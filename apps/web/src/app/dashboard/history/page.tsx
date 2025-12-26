"use client";
import { useEffect, useState } from 'react';
import { getUserTasks } from '@/lib/api';
import Link from 'next/link';
import { Loader2, ArrowRight, Calendar, Clock, Sparkles } from 'lucide-react';
import { ResearchJob } from '@ai-research-agent/shared';

export default function HistoryPage() {
    const [jobs, setJobs] = useState<ResearchJob[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const data = await getUserTasks();
                setJobs(data.jobs);
            } catch (error) {
                console.error('Failed to load history', error);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    if (loading) return <div className="p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="max-w-5xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8">Research History</h1>

            {jobs.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border shadow-sm">
                    <Sparkles className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No research yet</h3>
                    <p className="text-gray-500 mb-6">Start your first autonomous research job today.</p>
                    <Link
                        href="/dashboard/new"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
                    >
                        Start Research
                    </Link>
                </div>
            ) : (
                <div className="grid gap-4">
                    {jobs.map((job) => (
                        <Link
                            key={job._id}
                            href={`/dashboard/jobs/${job._id}`}
                            className="block bg-white p-6 rounded-xl border hover:border-blue-500 hover:shadow-md transition-all group"
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-2">
                                        {job.prompt}
                                    </h3>
                                    <div className="flex items-center gap-4 text-sm text-gray-500">
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            {new Date(job.createdAt).toLocaleDateString()}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            {job.depth}
                                        </div>
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium 
                      ${job.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                                                job.status === 'FAILED' ? 'bg-red-100 text-red-700' :
                                                    'bg-blue-100 text-blue-700'}`}>
                                            {job.status}
                                        </span>
                                    </div>
                                </div>
                                <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-blue-500 transition-colors" />
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
