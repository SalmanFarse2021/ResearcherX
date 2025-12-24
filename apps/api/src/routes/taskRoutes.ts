import express from 'express';
import { Task } from '../models/Task';
import { taskQueue } from '../queue/taskQueue';

const router = express.Router();

// Create new research task
router.post('/', async (req, res) => {
    const { prompt, userId } = req.body;

    if (!prompt || !userId) {
        return res.status(400).json({ message: 'Prompt and UserId are required' });
    }

    try {
        const task = await Task.create({
            userId,
            prompt,
            status: 'pending'
        });

        await taskQueue.add('research-job', {
            taskId: task._id,
            prompt,
            userId
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: (error as Error).message });
    }
});

// Get task status
router.get('/:id', async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.json(task);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get user tasks
router.get('/user/:userId', async (req, res) => {
    try {
        const tasks = await Task.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

export default router;
