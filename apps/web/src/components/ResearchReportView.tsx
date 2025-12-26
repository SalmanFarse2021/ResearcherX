"use client";

import { FileText, ExternalLink, CheckCircle, AlertTriangle, BookOpen } from 'lucide-react';

interface ReportViewProps {
    report: {
        executiveSummary: string;
        keyFindings: Array<{ point: string; citations: string[] }>;
        analysis: string;
        conclusion: string;
        references: Array<{ id: string; title: string; url: string; credibilityScore?: number }>;
        followUpQuestions?: string[];
    };
}

export function ResearchReportView({ report }: ReportViewProps) {
    if (!report) return null;

    const getCredibilityColor = (score: number = 0) => {
        if (score >= 80) return 'text-green-600 bg-green-50 border-green-200';
        if (score >= 50) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
        return 'text-red-600 bg-red-50 border-red-200';
    };

    const getCredibilityLabel = (score: number = 0) => {
        if (score >= 80) return 'High Credibility';
        if (score >= 50) return 'Medium Credibility';
        return 'Unverified / Low';
    };

    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden animate-in fade-in duration-500">

            {/* Executive Summary */}
            <div className="p-8 border-b border-gray-100 bg-gradient-to-br from-blue-50/50 to-white">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-blue-600" /> Executive Summary
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed font-serif">
                    {report.executiveSummary}
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">

                {/* Main Content */}
                <div className="col-span-2 p-8 space-y-8">

                    {/* Key Findings */}
                    <section>
                        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-green-600" /> Key Findings
                        </h3>
                        <ul className="space-y-4">
                            {report.keyFindings?.map((item, idx) => (
                                <li key={idx} className="flex gap-3 items-start p-4 bg-gray-50 rounded-lg border border-gray-100 hover:border-blue-200 transition-colors">
                                    <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                                        {idx + 1}
                                    </span>
                                    <div>
                                        <p className="text-gray-800 font-medium mb-1">{item.point}</p>
                                        {item.citations?.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {item.citations.map((cid, cIdx) => {
                                                    const ref = report.references?.find(r => r.id === cid);
                                                    return ref ? (
                                                        <a
                                                            key={cIdx}
                                                            href={ref.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100/50 text-blue-700 hover:bg-blue-100 hover:text-blue-800 transition-colors border border-blue-200/50 hover:border-blue-300"
                                                            title={ref.title}
                                                        >
                                                            Source [{cid}]
                                                            <ExternalLink className="w-2.5 h-2.5 ml-1 opacity-50" />
                                                        </a>
                                                    ) : (
                                                        <span key={cIdx} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-500 cursor-not-allowed">
                                                            Source [{cid}]
                                                        </span>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Detailed Analysis */}
                    <section className="prose prose-blue max-w-none">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">Detailed Analysis</h3>
                        <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                            {/* Simple regex to highlight [N] citations could be added here if needed, but keeping it simple for now */}
                            {report.analysis}
                        </div>
                    </section>

                    {/* Conclusion */}
                    <section className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                        <h3 className="text-lg font-semibold text-blue-900 mb-2">Conclusion</h3>
                        <p className="text-blue-800">{report.conclusion}</p>
                    </section>

                    {/* Follow-up Questions */}
                    {report.followUpQuestions && report.followUpQuestions.length > 0 && (
                        <section className="mt-8 pt-8 border-t border-gray-100 animate-in slide-in-from-bottom-4 duration-700 delay-300">
                            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <span className="text-2xl">🤔</span> What's Next?
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {report.followUpQuestions.map((question, idx) => (
                                    <a
                                        key={idx}
                                        href={`/dashboard/new?prompt=${encodeURIComponent(question)}`}
                                        className="group relative p-4 bg-white border-2 border-dashed border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all text-left flex flex-col justify-between h-full"
                                    >
                                        <p className="font-semibold text-gray-700 group-hover:text-blue-700 mb-2 text-sm leading-snug">
                                            "{question}"
                                        </p>
                                        <div className="flex items-center text-xs font-bold text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider">
                                            Start Research <ExternalLink className="w-3 h-3 ml-1" />
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </section>
                    )}

                </div>

                {/* Sidebar: References */}
                <div className="col-span-1 bg-gray-50/50 p-6 lg:border-l border-gray-100">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <ExternalLink className="w-4 h-4" /> References & Credibility
                    </h3>
                    <div className="space-y-3">
                        {report.references?.map((ref) => {
                            const score = ref.credibilityScore || 0; // Default to 0 if missing
                            const colorClass = getCredibilityColor(score);

                            return (
                                <a
                                    key={ref.id}
                                    href={ref.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-sm transition-all text-sm group"
                                >
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <span className="font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600">
                                            [{ref.id}] {ref.title || 'Untitled Source'}
                                        </span>
                                        <ExternalLink className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>

                                    <div className="flex items-center justify-between mb-1.5">
                                        <div className={`text-xs px-2 py-0.5 rounded-full border ${colorClass} font-semibold`}>
                                            {getCredibilityLabel(score)}
                                        </div>
                                        <span className="text-xs font-bold text-gray-500">{score}/100</span>
                                    </div>

                                    {/* Score Bar */}
                                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${score >= 80 ? 'bg-green-500' : score >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                            style={{ width: `${score}%` }}
                                        />
                                    </div>

                                    <p className="text-gray-400 text-xs mt-2 truncate flex items-center gap-1">
                                        <img
                                            src={`https://www.google.com/s2/favicons?domain=${new URL(ref.url).hostname}&sz=16`}
                                            alt=""
                                            className="w-3 h-3 opacity-70"
                                            onError={(e) => (e.currentTarget.style.display = 'none')}
                                        />
                                        {new URL(ref.url).hostname}
                                    </p>
                                </a>
                            );
                        })}
                        {(!report.references || report.references.length === 0) && (
                            <div className="text-sm text-gray-500 italic p-4 text-center">No references linked.</div>
                        )}
                    </div>

                    <div className="mt-8 p-4 bg-yellow-50 border border-yellow-100 rounded-lg">
                        <div className="flex gap-2">
                            <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                            <div className="space-y-1">
                                <p className="text-xs font-semibold text-yellow-800">Verify Source Credibility</p>
                                <p className="text-xs text-yellow-700 leading-relaxed">
                                    Scores are AI-generated estimates based on domain reputation. Always check the original source content.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
