import mongoose from 'mongoose';
import { ResearchJob, ResearchJobStatus } from '@ai-research-agent/shared';

const researchJobSchema = new mongoose.Schema<ResearchJob>({
    userId: { type: String, required: true, index: true },
    prompt: { type: String, required: true },
    depth: { type: String, enum: ['quick', 'standard', 'deep'], default: 'standard' },
    status: {
        type: String,
        enum: ['QUEUED', 'RUNNING', 'COMPLETED', 'FAILED'],
        default: 'QUEUED'
    },
    progress: { type: Number, default: 0 },
    resultSummary: { type: String },
    finalReport: { type: mongoose.Schema.Types.Mixed },
    pdfUrl: { type: String },
    errorMessage: { type: String },
    logs: [{ message: String, ts: Date }],
}, {
    timestamps: true
});

export const ResearchJobModel = mongoose.model('ResearchJob', researchJobSchema);
