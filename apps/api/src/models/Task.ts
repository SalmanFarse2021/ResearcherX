import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
    userId: { type: String, required: true }, // Firebase UID
    prompt: { type: String, required: true },
    status: {
        type: String,
        enum: ['pending', 'planning', 'researching', 'extracting', 'analyzing', 'generating_report', 'completed', 'failed'],
        default: 'pending'
    },
    progress: { type: Number, default: 0 },
    logs: [{ message: String, timestamp: Date }],
    reportId: { type: mongoose.Schema.Types.ObjectId, ref: 'Report' },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

export const Task = mongoose.model('Task', taskSchema);
