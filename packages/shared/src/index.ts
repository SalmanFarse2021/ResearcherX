export type ResearchJobStatus = 'QUEUED' | 'RUNNING' | 'COMPLETED' | 'FAILED';

export interface ResearchJob {
    _id: string;
    userId: string;
    prompt: string;
    depth: 'quick' | 'standard' | 'deep';
    status: ResearchJobStatus;
    progress: number;
    resultSummary?: string;
    pdfUrl?: string;
    errorMessage?: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateJobRequest {
    prompt: string;
    depth?: 'quick' | 'standard' | 'deep';
    sources?: number;
}

export interface CreateJobResponse {
    jobId: string;
}

export interface JobStatusResponse {
    job: ResearchJob;
}
