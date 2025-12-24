"use client";
import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import { getTask } from '@/lib/api';
import { Loader2, CheckCircle, AlertCircle, FileDown, Terminal, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function TaskPage() {
    const { id } = useParams();
    const [task, setTask] = useState<any>(null);
    const [error, setError] = useState('');
    const logsEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (id) {
            loadTask();
            const interval = setInterval(loadTask, 3000);
            return () => clearInterval(interval);
        }
    }, [id]);

    useEffect(() => {
        logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [task?.logs]);

    const loadTask = async () => {
        try {
            const data = await getTask(id as string);
            setTask(data);
            if (data.status === 'completed' || data.status === 'failed') {
                // Slow down polling or stop? Keeping it simple for MVP
            }
        } catch (err) {
            setError('Failed to load task');
        }
    };

    if (!task && !error) return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;
    if (error) return <div className="text-red-500 text-center p-8">{error}</div>;

    const isCompleted = task.status === 'completed';
    const isFailed = task.status === 'failed';

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <Link href="/" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back to Dashboard
            </Link>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{task.prompt}</h1>
                        <p className="text-sm text-gray-500 mt-1">ID: {task._id}</p>
                    </div>
                    {isCompleted ? (
                        <span className="flex items-center gap-1 text-green-600 font-medium bg-green-50 px-3 py-1 rounded-full">
                            <CheckCircle className="w-5 h-5" /> Completed
                        </span>
                    ) : isFailed ? (
                        <span className="flex items-center gap-1 text-red-600 font-medium bg-red-50 px-3 py-1 rounded-full">
                            <AlertCircle className="w-5 h-5" /> Failed
                        </span>
                    ) : (
                        <span className="flex items-center gap-1 text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-full animate-pulse">
                            <Loader2 className="w-5 h-5 animate-spin" /> In Progress
                        </span>
                    )}
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium text-gray-700">
                        <span className="capitalize">{task.status.replace('_', ' ')}</span>
                        <span>{task.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                        <div
                            className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${task.progress}%` }}
                        ></div>
                    </div>
                </div>

                {/* Action: Download Report */}
                {isCompleted && task.reportId && (
                    <div className="pt-4 border-t border-gray-100">
                        <a
                            href={`${process.env.NEXT_PUBLIC_API_URL?.replace('/api', '')}/reports/report-${task._id}.pdf`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm"
                        >
                            <FileDown className="w-5 h-5 mr-2" />
                            Download Research Report (PDF)
                        </a>
                    </div>
                )}
            </div>

            {/* Terminal Logs */}
            <div className="bg-gray-900 rounded-xl shadow-lg border border-gray-800 overflow-hidden">
                <div className="bg-gray-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
                    <Terminal className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-mono text-gray-400">Agent Logs</span>
                </div>
                <div className="p-4 h-64 overflow-y-auto font-mono text-sm space-y-1">
                    {task.logs.map((log: any, i: number) => (
                        <div key={i} className="flex gap-2 text-gray-300">
                            <span className="text-gray-500 shrink-0">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                            <span>{log.message}</span>
                        </div>
                    ))}
                    {(!task.logs || task.logs.length === 0) && (
                        <div className="text-gray-500 italic">Waiting for agent to start...</div>
                    )}
                    <div ref={logsEndRef} />
                </div>
            </div>
        </div>
    );
}
