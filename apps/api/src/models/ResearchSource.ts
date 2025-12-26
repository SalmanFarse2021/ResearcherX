import mongoose from 'mongoose';

const researchSourceSchema = new mongoose.Schema({
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'ResearchJob', required: true, index: true },
    url: { type: String, required: true },
    title: String,
    snippet: String,
    score: Number,
    fetchedAt: Date,
    embedding: [Number]
}, { timestamps: true });

export const ResearchSourceModel = mongoose.model('ResearchSource', researchSourceSchema);
