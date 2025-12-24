import { Request, Response } from 'express';
import { ResearchJobModel } from '../models/ResearchJob';
import { CreateJobRequest } from '@ai-research-agent/shared';
import { z } from 'zod';
import { taskQueue } from '../queue/taskQueue';

const createJobSchema = z.object({
    prompt: z.string().min(5),
    depth: z.enum(['quick', 'standard', 'deep']).optional(),
    sources: z.number().optional()
});

export const createJob = async (req: Request, res: Response) => {
    try {
        const validation = createJobSchema.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).json({ errors: validation.error.errors });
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
        await taskQueue.add('research-job', {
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
