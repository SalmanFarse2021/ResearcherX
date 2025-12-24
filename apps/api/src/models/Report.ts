import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    taskId: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
    title: { type: String, required: true },
    summary: { type: String },
    content: { type: mongoose.Schema.Types.Mixed }, // Structured content (sections, tables)
    pdfUrl: { type: String },
    sources: [{ title: String, url: String }],
    createdAt: { type: Date, default: Date.now },
});

export const Report = mongoose.model('Report', reportSchema);
