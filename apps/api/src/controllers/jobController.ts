import { Request, Response } from 'express';
import { ResearchJobModel } from '../models/ResearchJob';
import { CreateJobRequest } from '@ai-research-agent/shared';
import { z } from 'zod';
import { researchQueue } from '../queues/researchQueue';
import path from 'path';
import fs from 'fs';

const createJobSchema = z.object({
    prompt: z.string().min(5),
    depth: z.enum(['quick', 'standard', 'deep']).optional(),
    sources: z.number().optional()
});

export const createJob = async (req: Request, res: Response) => {
    try {
        const validation = createJobSchema.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).json({ errors: validation.error.issues });
        }

        const { prompt, depth, sources } = req.body as CreateJobRequest;
        const userId = (req as any).user.uid;

        const job = await ResearchJobModel.create({
            userId,
            prompt,
            depth: depth || 'standard',
            status: 'QUEUED',
            progress: 0
        });

        // Enqueue to Redis
        await researchQueue.add('research-job', {
            jobId: job._id,
            prompt,
            depth,
            sources,
            userId
        });

        res.status(201).json({ jobId: job._id });
    } catch (error) {
        console.error('Create Job Error:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

export const getJob = async (req: Request, res: Response) => {
    try {
        const job = await ResearchJobModel.findOne({
            _id: req.params.id,
            userId: (req as any).user.uid
        });

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        res.json({ job });
    } catch (error) {
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

// Secure PDF Download
export const downloadReport = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        //@ts-ignore
        const userId = req.user?.uid;

        const job = await ResearchJobModel.findOne({ _id: id, userId });
        if (!job || !job.pdfUrl) {
            return res.status(404).json({ error: 'Report not found' });
        }

        const reportPath = path.join(process.cwd(), 'storage/reports', path.basename(job.pdfUrl));

        if (!fs.existsSync(reportPath)) {
            return res.status(404).json({ error: 'File missing on server' });
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="report-${id}.pdf"`);
        const stream = fs.createReadStream(reportPath);
        stream.pipe(res);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Download failed' });
    }
};

export const listJobs = async (req: Request, res: Response) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = 10;
        const skip = (page - 1) * limit;

        const jobs = await ResearchJobModel.find({ userId: (req as any).user.uid })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        res.json({ jobs });
    } catch (error) {
        res.status(500).json({ message: 'Internal Server Error' });
    }
};
