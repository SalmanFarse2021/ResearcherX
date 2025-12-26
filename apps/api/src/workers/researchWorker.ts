import { Worker, Job } from 'bullmq';
import * as dotenv from 'dotenv';
import { connectDB, redisConnection } from '../config/db';
import { ResearchJobModel } from '../models/ResearchJob';
import { ResearchSourceModel } from '../models/ResearchSource';
import { planResearch } from '../agents/planningAgent';
import { conductResearch } from '../agents/researchAgent';
import { analyzeFindings } from '../agents/analysisAgent';
import { generatePDF } from '../agents/reportAgent';
import { sendReportEmail } from '../services/emailService';
import { generateEmbedding } from '../services/openaiService';
import { upsertResearchMemory, queryRelevantMemory } from '../memory/memoryStore';
import { RESEARCH_QUEUE_NAME } from '../queues/researchQueue';
import path from 'path';

dotenv.config();

// Progress Milestones
const PROGRESS = {
    STARTED: 5,
    SEARCHING: 15,
    FETCHING: 35,
    EXTRACTING: 55,
    SUMMARIZING: 75,
    ANALYZING: 85,
    GENERATING: 95,
    COMPLETED: 100
};

const runWorker = async () => {
    await connectDB();
    console.log('Worker: DB Connected');

    const researchWorker = new Worker(RESEARCH_QUEUE_NAME, async (job: Job) => {
        const { jobId, prompt, depth, userId } = job.data;
        console.log(`[Job ${jobId}] Started processing: ${prompt}`);

        const updateJob = async (data: any) => {
            await ResearchJobModel.findByIdAndUpdate(jobId, data);
        };

        try {
            await updateJob({ status: 'RUNNING', progress: PROGRESS.STARTED });
            await job.updateProgress(PROGRESS.STARTED);

            // 1. Plan
            const queries = await planResearch(prompt, depth);
            await updateJob({ progress: PROGRESS.SEARCHING, logs: [{ message: 'Planning complete', ts: new Date() }] });
            await job.updateProgress(PROGRESS.SEARCHING);

            // 2. Research (Web Search + Extraction)
            // Note: conductResearch currently handles both search and extraction.
            // Ideally we split them for granular progress, but for now we wrap it.
            await updateJob({ logs: [{ message: `Searching for: ${queries.length} queries`, ts: new Date() }] });
            const researchData = await conductResearch(queries);
            console.log(`[Job ${jobId}] Sources Found: ${researchData.length}`);
            if (researchData.length === 0) {
                await updateJob({ logs: [{ message: 'WARNING: No research sources found. Report may be empty.', ts: new Date() }] });
            }

            // Save Sources to DB
            if (researchData.length > 0) {
                const sourceDocs = await Promise.all(researchData.map(async (d) => {
                    const vector = await generateEmbedding(d.content.slice(0, 1000)); // Embed first 1000 chars
                    return {
                        jobId,
                        url: d.url,
                        title: d.title,
                        snippet: (d as any).snippet || 'No snippet',
                        score: d.score,
                        fetchedAt: new Date(),
                        embedding: vector
                    };
                }));
                await ResearchSourceModel.insertMany(sourceDocs);
            }

            await updateJob({ progress: PROGRESS.EXTRACTING, logs: [{ message: `Extracted ${researchData.length} sources`, ts: new Date() }] });
            await job.updateProgress(PROGRESS.EXTRACTING);

            // 3. Analyze / Summarize
            await updateJob({ progress: PROGRESS.SUMMARIZING });

            // Memory Retrieval
            const relevantMemory = await queryRelevantMemory(userId, prompt);
            const memoryContext = relevantMemory.map(m => `[Prior Research]: ${m.text}`).join('\n\n');
            if (relevantMemory.length > 0) {
                await updateJob({ logs: [{ message: `Retrieved ${relevantMemory.length} relevant memory chunks`, ts: new Date() }] });
            }

            // Construct context string for analysis
            const currentResearchContext = researchData.map((d, i) => `Source ${i + 1}: ${d.title}\n${d.content.slice(0, 5000)}`).join('\n\n');
            const analysisContext = `
              ${memoryContext}
              
              --- Current Research ---
              ${currentResearchContext}
            `;

            const reportJson = await analyzeFindings(prompt, analysisContext);
            const reportSummary = reportJson.executiveSummary || 'Research completed.';

            // Upsert NEW Memory
            if (reportJson.analysis) {
                await upsertResearchMemory(jobId, userId, prompt, reportJson.analysis);
            }

            await updateJob({
                progress: PROGRESS.ANALYZING,
                resultSummary: reportSummary.slice(0, 200) + '...',
                finalReport: reportJson
            });

            // 4. Report
            await updateJob({ progress: PROGRESS.GENERATING });
            await job.updateProgress(PROGRESS.GENERATING);
            // Pass the JSON object directly; reportAgent handles it
            const fileName = await generatePDF(`Research Report: ${prompt}`, JSON.stringify(reportJson), jobId);
            const pdfUrl = `/reports/${fileName}`;

            // 5. Email
            const reportPath = path.join(process.cwd(), 'storage/reports', path.basename(pdfUrl));
            if (userId) { // Ensure strict check
                await sendReportEmail(userId, prompt, reportPath);
            }

            await updateJob({
                status: 'COMPLETED',
                progress: PROGRESS.COMPLETED,
                pdfUrl,
                logs: [{ message: 'Job completed', ts: new Date() }]
            });

            console.log(`[Job ${jobId}] Completed`);

        } catch (error: any) {
            console.error(`[Job ${jobId}] Failed:`, error);
            await updateJob({
                status: 'FAILED',
                errorMessage: error.message,
                logs: [{ message: `Failed: ${error.message}`, ts: new Date() }]
            });
            throw error;
        }
    }, {
        connection: redisConnection,
        concurrency: 2
    });

    researchWorker.on('completed', (job: Job) => {
        console.log(`[Job ${job.id}] Finished`);
    });

    researchWorker.on('failed', (job: Job | undefined, err: Error) => {
        console.log(`[Job ${job?.id}] Failed: ${err.message}`);
    });

    console.log('Worker: Listening for jobs...');
};

// Start if running directly
if (require.main === module) {
    runWorker().catch(console.error);
}
