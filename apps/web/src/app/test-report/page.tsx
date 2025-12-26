"use client";

import { ResearchReportView } from "@/components/ResearchReportView";

const MOCK_REPORT = {
    executiveSummary: "This is a test report to verify the new citation and credibility features. The system now scores sources based on their domain reputation and quality.",
    keyFindings: [
        {
            point: "Government sources are rated highly.",
            citations: ["1"]
        },
        {
            point: "Commercial blogs have medium credibility.",
            citations: ["2"]
        },
        {
            point: "Unverified or ad-heavy sites get low scores.",
            citations: ["3"]
        }
    ],
    analysis: "The new system analyzes content depth and domain authority.\n\nFor example, sources from .gov domains [1] are automatically boosted. Meanwhile, quality industry blogs [2] receive a moderate score. \n\nHowever, spammy or thin content [3] is flagged with a low score to warn users.",
    conclusion: "The credibility scoring system provides users with immediate visual feedback on source quality.",
    references: [
        {
            id: "1",
            title: "Official Health Guidelines",
            url: "https://www.cdc.gov/health",
            credibilityScore: 95
        },
        {
            id: "2",
            title: "Tech Trends 2025",
            url: "https://techcrunch.com/trends",
            credibilityScore: 65
        },
        {
            id: "3",
            title: "Clickbait News Daily",
            url: "https://ad-farm.net/news",
            credibilityScore: 30
        }
    ],
    followUpQuestions: [
        "How do different regions compare in credibility standards?",
        "What are the pricing implications of high-quality data sources?",
        "Can we analyze the impact of AI on fake news detection?"
    ]
};

export default function TestReportPage() {
    return (
        <div className="max-w-4xl mx-auto py-12 px-6">
            <h1 className="text-3xl font-bold mb-8">Credibility & Follow-up UI Test</h1>
            <ResearchReportView report={MOCK_REPORT} />
        </div>
    );
}
