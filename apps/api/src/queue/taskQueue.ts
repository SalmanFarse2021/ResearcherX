import { Queue, Worker } from 'bullmq';
import { redisConnection } from '../config/db';
import { Task } from '../models/Task';
import { Report } from '../models/Report';
import { planResearch } from '../agents/planningAgent';
import { researchTask } from '../agents/researchAgent';
import { analyzeAndWrite } from '../agents/analysisAgent';
import { generatePDF } from '../agents/reportAgent';
import { sendReportEmail } from '../services/emailService';
import path from 'path';

export const taskQueue = new Queue('research-tasks', { connection: redisConnection });

const worker = new Worker('research-tasks', async job => {
    const { taskId, prompt, userId } = job.data;
    console.log(`Processing task ${taskId} for user ${userId}`);

    try {
        // 1. Planning
        await Task.findByIdAndUpdate(taskId, { status: 'planning', progress: 10, $push: { logs: { message: 'Started planning...', timestamp: new Date() } } });
        const plan = await planResearch(prompt);

        // 2. Researching
        await Task.findByIdAndUpdate(taskId, { status: 'researching', progress: 30, $push: { logs: { message: `Researching: ${plan.searchQueries.join(', ')}`, timestamp: new Date() } } });
        const researchData = await researchTask(plan.searchQueries);

        // 3. Analyzing
        await Task.findByIdAndUpdate(taskId, { status: 'analyzing', progress: 60, $push: { logs: { message: 'Analyzing data and writing report...', timestamp: new Date() } } });
        const reportContent = await analyzeAndWrite(plan.reportStructure, researchData);

        // 4. Generating Report
        await Task.findByIdAndUpdate(taskId, { status: 'generating_report', progress: 90, $push: { logs: { message: 'Generating PDF...', timestamp: new Date() } } });

        const fileName = `report-${taskId}.pdf`;
        const distinctPublicPath = 'public/reports';
        const outputPath = path.join(process.cwd(), distinctPublicPath, fileName);

        await generatePDF(`Research Report: ${prompt}`, reportContent, outputPath);

        // 5. Save Report to DB
        const report = await Report.create({
            userId,
            taskId,
            title: `Research: ${prompt}`,
            summary: "Generated automatically.",
            content: reportContent,
            sources: researchData.map(d => ({ title: d.title, url: d.url })),
            pdfUrl: `/reports/${fileName}`
        });

        // 6. Email Report
        await Task.findByIdAndUpdate(taskId, { $push: { logs: { message: 'Sending email...', timestamp: new Date() } } });
        await sendReportEmail(userId, prompt, outputPath);

        // 7. Complete
        await Task.findByIdAndUpdate(taskId, { status: 'completed', progress: 100, reportId: report._id, $push: { logs: { message: 'Task completed and emailed.', timestamp: new Date() } } });
        console.log(`Task ${taskId} completed.`);

    } catch (error) {
        console.error(`Task ${taskId} failed:`, error);
        await Task.findByIdAndUpdate(taskId, { status: 'failed', $push: { logs: { message: `Error: ${(error as Error).message}`, timestamp: new Date() } } });
    }

}, { connection: redisConnection });

worker.on('error', err => {
    console.error('Worker error:', err);
});
