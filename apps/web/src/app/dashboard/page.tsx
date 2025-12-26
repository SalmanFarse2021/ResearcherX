"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getUserTasks } from '@/lib/api';
import Link from 'next/link';
import { Plus, Clock, ArrowRight, Activity, FileText, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { Card } from '@/components/Card';

export default function DashboardPage() {
    const { user } = useAuth();
    const [tasks, setTasks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            loadRecentTasks();
        }
    }, [user]);

    const loadRecentTasks = async () => {
        try {
            const data = await getUserTasks();
            const jobs = data.jobs || [];
            const sorted = jobs.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);
            setTasks(sorted);
        } catch (error) {
            console.error('Failed to load tasks', error);
        } finally {
            setLoading(false);
        }
    };

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 18) return 'Good afternoon';
        return 'Good evening';
    };

    if (!user) return null;

    return (
        <div className="space-y-10 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-4xl md:text-5xl font-black text-foreground tracking-tight">
                        {getGreeting()}, <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">{user.displayName?.split(' ')[0] || 'Researcher'}</span>
                    </h1>
                    <p className="text-muted-foreground mt-2 text-lg">Ready to unlock new insights?</p>
                </div>
                <Link
                    href="/dashboard/new"
                    className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all hover:scale-105 active:scale-95"
                >
                    <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                    New Research
                </Link>
            </div>

            {/* Stats / Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Reports Card */}
                <Card variant="glass" hover className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-xl shadow-lg">
                            <Activity className="w-7 h-7" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Total Reports</p>
                            <p className="text-3xl font-black text-foreground">{tasks.length}+</p>
                        </div>
                    </div>
                </Card>

                {/* Quick Stats Card */}
                <Card variant="glass" hover className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-xl shadow-lg">
                            <TrendingUp className="w-7 h-7" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">This Week</p>
                            <p className="text-3xl font-black text-foreground">{tasks.filter(t => {
                                const weekAgo = new Date();
                                weekAgo.setDate(weekAgo.getDate() - 7);
                                return new Date(t.createdAt) > weekAgo;
                            }).length}</p>
                        </div>
                    </div>
                </Card>

                {/* New Research CTA Card */}
                <Link href="/dashboard/new" className="block group">
                    <div className="h-full p-6 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-xl text-white shadow-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform group-hover:scale-105 group-hover:-rotate-1">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                                <Sparkles className="w-7 h-7" />
                            </div>
                            <ArrowRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1" />
                        </div>
                        <h3 className="text-xl font-bold mb-1">Start New Research</h3>
                        <p className="text-white/80 text-sm">Launch an autonomous agent task</p>
                    </div>
                </Link>
            </div>

            {/* Recent Activity */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3 text-foreground">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Clock className="w-6 h-6 text-primary" />
                        </div>
                        Recent Activity
                    </h2>
                    <Link href="/dashboard/history" className="text-sm font-semibold text-primary hover:text-primary/80 flex items-center gap-1 group">
                        View All
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <Card variant="elevated" className="overflow-hidden">
                    {loading ? (
                        <div className="p-12 text-center">
                            <div className="inline-flex items-center gap-3 text-muted-foreground">
                                <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                                Loading activity...
                            </div>
                        </div>
                    ) : tasks.length === 0 ? (
                        <div className="p-16 text-center">
                            <div className="w-20 h-20 bg-gradient-to-br from-muted to-muted/50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-muted-foreground">
                                <FileText className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-bold text-foreground mb-2">No research yet</h3>
                            <p className="text-muted-foreground mb-8 max-w-md mx-auto">Start your first research task to see it here and unlock the power of AI-driven insights.</p>
                            <Link
                                href="/dashboard/new"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-purple-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                            >
                                <Plus className="w-5 h-5" />
                                Create Your First Task
                            </Link>
                        </div>
                    ) : (
                        <div className="divide-y divide-border">
                            {tasks.map((task) => (
                                <Link
                                    key={task._id}
                                    href={`/dashboard/jobs/${task._id}`}
                                    className="block hover:bg-muted/30 transition-all duration-300 group"
                                >
                                    <div className="p-6 flex items-center justify-between gap-4">
                                        <div className="flex items-center gap-4 min-w-0 flex-1">
                                            <div className={`p-3 rounded-xl flex-shrink-0 shadow-md ${task.status === 'completed'
                                                    ? 'bg-gradient-to-br from-green-500 to-emerald-500 text-white'
                                                    : task.status === 'failed'
                                                        ? 'bg-gradient-to-br from-red-500 to-pink-500 text-white'
                                                        : 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white'
                                                }`}>
                                                <FileText className="w-6 h-6" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <h4 className="font-bold text-foreground truncate text-lg group-hover:text-primary transition-colors">
                                                    {task.prompt}
                                                </h4>
                                                <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                                                    <span>{new Date(task.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                                    <span>•</span>
                                                    <span className="capitalize font-medium">{task.status.replace('_', ' ')}</span>
                                                </p>
                                            </div>
                                        </div>
                                        <ArrowRight className="w-6 h-6 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}
