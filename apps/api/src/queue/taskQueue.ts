import { Queue } from 'bullmq';
import { redisConnection } from '../config/db';

// Ensure redisConnection is exported from db.ts or create new one
export const taskQueue = new Queue('research-jobs', { connection: redisConnection });

// Worker will be implemented in Part 2
