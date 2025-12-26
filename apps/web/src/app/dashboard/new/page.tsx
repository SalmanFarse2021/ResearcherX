"use client";
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createTask } from '@/lib/api';
import { Loader2, Sparkles, Zap, BookOpen, TrendingUp, Search } from 'lucide-react';
import { Card } from '@/components/Card';
import { Textarea } from '@/components/Input';
import { Suspense } from 'react';

const TEMPLATES = [
    {
        id: 'market',
        icon: TrendingUp,
        label: 'Market Analysis',
        prompt: 'Conduct a comprehensive market analysis for [Industry/Product]. Include size, CAGR, key trends, and major competitors.',
        gradient: 'from-green-500 to-emerald-500'
    },
    {
        id: 'tech',
        icon: Zap,
        label: 'Tech Deep Dive',
        prompt: 'Explain the technical architecture, pros/cons, and future outlook of [Technology]. Compare it with alternatives.',
        gradient: 'from-yellow-500 to-orange-500'
    },
    {
        id: 'competitor',
        icon: Search,
        label: 'Competitor Intel',
        prompt: 'Analyze top 3 competitors of [Company]. Focus on pricing, features, GTM strategy, and weaknesses.',
        gradient: 'from-blue-500 to-cyan-500'
    },
    {
        id: 'academic',
        icon: BookOpen,
        label: 'Literature Review',
        prompt: 'Write a literature review on [Topic]. Summarize key papers from the last 3 years and identify research gaps.',
        gradient: 'from-purple-500 to-pink-500'
    }
];

const DEPTH_OPTIONS = [
    { value: 'quick', label: 'Quick', emoji: '⚡', sources: '3 sources', desc: 'Fast overview' },
    { value: 'standard', label: 'Standard', emoji: '🔍', sources: '10 sources', desc: 'Balanced depth' },
    { value: 'deep', label: 'Deep', emoji: '🧠', sources: '20 sources', desc: 'Comprehensive' },
];

function NewTaskForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [prompt, setPrompt] = useState(searchParams.get('prompt') || '');
    const [depth, setDepth] = useState<'quick' | 'standard' | 'deep'>('standard');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        setLoading(true);
        try {
            const { jobId } = await createTask(prompt, depth);
            router.push(`/dashboard/jobs/${jobId}`);
        } catch (error: any) {
            console.error(error);
            const msg = error.response?.data?.message || error.response?.data?.errors?.[0]?.message || error.message || 'Failed to start research';
            alert('Error: ' + msg);
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-6 animate-in fade-in duration-700">
            {/* Header */}
            <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6">
                    <Sparkles className="w-4 h-4" />
                    AI-Powered Research
                </div>
                <h1 className="text-5xl md:text-6xl font-black text-foreground mb-4 tracking-tight">
                    What do you want to{' '}
                    <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                        research?
                    </span>
                </h1>
                <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
                    Next-generation autonomous agent powered by <span className="font-semibold text-foreground">Advanced AI</span>
                </p>
            </div>

            {/* Research Form */}
            <form onSubmit={handleSubmit} className="space-y-8 mb-16">
                <Card variant="glass" className="p-8">
                    <div className="space-y-6">
                        {/* Textarea */}
                        <div className="relative">
                            <textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="e.g. Analyze the future of solid-state batteries for EVs..."
                                className="w-full p-6 text-lg rounded-2xl border-2 border-border bg-background/50 backdrop-blur-sm text-foreground placeholder:text-muted-foreground shadow-sm focus:ring-4 focus:ring-primary/20 focus:border-primary min-h-[180px] resize-none transition-all"
                                autoFocus
                            />
                            <div className="absolute bottom-4 right-4 text-xs text-muted-foreground">
                                {prompt.length} characters
                            </div>
                        </div>

                        {/* Depth Selector */}
                        <div>
                            <label className="block text-sm font-semibold text-foreground mb-3">Research Depth</label>
                            <div className="grid grid-cols-3 gap-3">
                                {DEPTH_OPTIONS.map((option) => (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => setDepth(option.value as any)}
                                        className={`p-4 rounded-xl border-2 transition-all duration-300 relative overflow-hidden group ${depth === option.value
                                            ? 'border-transparent shadow-lg text-white scale-105'
                                            : 'border-border bg-background/50 hover:border-primary/50 hover:bg-muted/50'
                                            }`}
                                    >
                                        {depth === option.value && (
                                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 -z-10" />
                                        )}
                                        <div className="text-2xl mb-1">{option.emoji}</div>
                                        <div className={`font-bold text-sm ${depth === option.value ? 'text-white' : 'text-foreground'}`}>{option.label}</div>
                                        <div className={`text-xs mt-1 ${depth === option.value ? 'text-white/80' : 'text-muted-foreground'}`}>{option.sources}</div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </Card>

                <div className="mt-8 flex justify-end">
                    <button
                        type="submit"
                        disabled={loading || !prompt.trim()}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-primary/25 transition-all flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Starting...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-5 h-5" />
                                Start Research
                            </>
                        )}
                    </button>
                </div>
            </form>

            {/* Templates */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-foreground">Quick Start Templates</h3>
                    <div className="text-sm text-muted-foreground">Click to use</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {TEMPLATES.map((t) => (
                        <button
                            key={t.id}
                            onClick={() => setPrompt(t.prompt)}
                            className="relative flex items-start gap-4 p-5 rounded-xl border-0 overflow-hidden text-left shadow-sm hover:shadow-xl hover:scale-105 transition-all group"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${t.gradient} opacity-10 group-hover:opacity-20 transition-opacity`} />

                            <div className={`p-3 bg-gradient-to-br ${t.gradient} text-white rounded-xl shadow-md group-hover:scale-110 transition-transform relative z-10`}>
                                <t.icon className="w-6 h-6" />
                            </div>
                            <div className="flex-1 min-w-0 relative z-10">
                                <span className="block font-bold text-foreground text-lg mb-1">{t.label}</span>
                                <span className="text-sm text-muted-foreground line-clamp-2">{t.prompt}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div >
    );
}

export default function NewTaskPage() {
    return (
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>}>
            <NewTaskForm />
        </Suspense>
    );
}
