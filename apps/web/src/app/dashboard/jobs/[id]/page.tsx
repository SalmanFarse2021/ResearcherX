"use client";
import { useEffect, useState } from 'react';
import { getTask, downloadJobReport } from '@/lib/api';
import { useParams } from 'next/navigation';
import { Loader2, CheckCircle, AlertTriangle, FileText, Download, Terminal } from 'lucide-react';
import { ResearchJob } from '@ai-research-agent/shared';
import { ResearchReportView } from '@/components/ResearchReportView';

export default function JobDetailPage() {
    const { id } = useParams();
    const [job, setJob] = useState<ResearchJob | null>(null);
    const [polling, setPolling] = useState(true);
    const [downloading, setDownloading] = useState(false);

    useEffect(() => {
        if (!id || !polling) return;

        const fetchJob = async () => {
            try {
                const data = await getTask(id as string);
                setJob(data.job);

                if (data.job.status === 'COMPLETED' || data.job.status === 'FAILED') {
                    setPolling(false);
                }
            } catch (error) {
                console.error('Error fetching job:', error);
            }
        };

        fetchJob();
        const interval = setInterval(fetchJob, 2000); // 2s polling
        return () => clearInterval(interval);
    }, [id, polling]);

    const handleDownload = async () => {
        if (!job) return;
        setDownloading(true);
        try {
            await downloadJobReport(job._id, job.prompt);
        } catch (error) {
            alert('Download failed');
        } finally {
            setDownloading(false);
        }
    };

    if (!job) return <div className="p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-8">
            {/* Header */}
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-2xl font-bold mb-2 text-foreground">{job.prompt}</h1>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium 
              ${job.status === 'COMPLETED' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                                job.status === 'FAILED' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                                    'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'}`}>
                            {job.status}
                        </span>
                        <span>{new Date(job.createdAt).toLocaleDateString()}</span>
                    </div>
                </div>

                {job.status === 'COMPLETED' && (
                    <button
                        onClick={handleDownload}
                        disabled={downloading}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 shadow-sm"
                    >
                        {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                        Download PDF
                    </button>
                )}
            </div>

            {/* Progress & Logs */}
            <div className="bg-card p-6 rounded-xl border border-border shadow-sm space-y-6">
                <div>
                    <div className="flex justify-between text-sm mb-2 text-muted-foreground">
                        <span>Research Progress</span>
                        <span>{job.progress}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                        <div
                            className="bg-primary h-2 rounded-full transition-all duration-500"
                            style={{ width: `${job.progress}%` }}
                        />
                    </div>
                </div>

                {/* Logs Panel - Keep Dark for Terminal Feel */}
                <div className="bg-zinc-950 text-zinc-300 p-4 rounded-lg font-mono text-sm h-48 overflow-y-auto border border-zinc-800">
                    <div className="flex items-center gap-2 text-zinc-500 mb-2 border-b border-zinc-900 pb-2">
                        <Terminal className="w-4 h-4" />
                        <span>Process Logs</span>
                    </div>
                    <div className="space-y-1">
                        {job.logs?.map((log, i) => (
                            <div key={i} className="flex gap-2">
                                <span className="text-zinc-600">[{new Date(log.ts).toLocaleTimeString()}]</span>
                                <span>{log.message}</span>
                            </div>
                        ))}
                        {!job.logs?.length && <span className="text-zinc-600 italic">Waiting for logs...</span>}
                    </div>
                </div>

                {/* Rich Report Preview */}
                {job.finalReport ? (
                    <ResearchReportView report={job.finalReport} />
                ) : job.resultSummary ? (
                    <div className="bg-muted p-4 rounded-lg">
                        <h3 className="font-semibold mb-2 flex items-center gap-2 text-foreground">
                            <FileText className="w-4 h-4" /> Summary
                        </h3>
                        <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{job.resultSummary}</p>
                    </div>
                ) : null}

                {/* Error */}
                {job.status === 'FAILED' && (
                    <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg text-red-700 dark:text-red-400 flex items-center gap-3">
                        <AlertTriangle className="w-5 h-5" />
                        <div>
                            <p className="font-medium">Job Failed</p>
                            <p className="text-sm">{job.errorMessage || 'Unknown error occurred.'}</p>
                        </div>
                    </div>
                )}
                {/* Actions Row */}
                <div className="flex gap-4">
                    {job.status === 'FAILED' && (
                        <button
                            onClick={async () => {
                                if (confirm('Retry this research task?')) {
                                    setDownloading(true);
                                    try {
                                        const { retryJob } = await import('@/lib/api');
                                        const newJob = await retryJob(job._id);
                                        window.location.href = `/dashboard/jobs/${newJob.jobId}`;
                                    } catch (e) {
                                        alert('Failed to retry');
                                        setDownloading(false);
                                    }
                                }
                            }}
                            disabled={downloading}
                            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
                        >
                            <Loader2 className={`w-4 h-4 ${downloading ? 'animate-spin' : 'hidden'}`} />
                            Retry Research
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
