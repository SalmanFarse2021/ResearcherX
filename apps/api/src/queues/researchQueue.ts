import { Queue } from 'bullmq';
import { redisConnection } from '../config/db';

export const RESEARCH_QUEUE_NAME = 'research-jobs';

export const researchQueue = new Queue(RESEARCH_QUEUE_NAME, {
    connection: redisConnection,
    defaultJobOptions: {
        attempts: 2,
        backoff: {
            type: 'exponential',
            delay: 5000
        },
        removeOnComplete: true,
        removeOnFail: false
    }
});
