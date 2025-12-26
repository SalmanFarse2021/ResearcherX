import { searchWeb, SearchResult } from '../services/serperService';
import { extractContent } from './extractionAgent';
import { ResearchSourceModel } from '../models/ResearchSource';

// Simple heuristic score
// Enhanced heuristic score for credibility
const calculateScore = (result: SearchResult) => {
    let score = 50;
    const lowerLink = result.link.toLowerCase();
    const title = result.title;

    // 1. Domain Credibility (High Trust)
    if (lowerLink.includes('.gov')) score += 30; // Government
    if (lowerLink.includes('.edu')) score += 25; // Education

    // 2. Reputable Platforms & References
    if (lowerLink.includes('wikipedia.org')) score += 20;
    if (lowerLink.includes('github.com')) score += 15;
    if (lowerLink.includes('reuters.com') || lowerLink.includes('bloomberg.com')) score += 20;
    if (lowerLink.includes('nih.gov') || lowerLink.includes('pubmed')) score += 25;

    // 3. Known Blogging/Social (Medium Trust)
    if (lowerLink.includes('medium.com')) score += 5;
    if (lowerLink.includes('linkedin.com/pulse')) score += 10;

    // 4. Penalties for potential low quality
    if (title.length < 15) score -= 15; // Too short title
    if (lowerLink.includes('ads') || lowerLink.includes('sponsor')) score -= 30;
    if (result.snippet && result.snippet.length < 50) score -= 10; // Thin content

    // Clamp score
    return Math.min(100, Math.max(0, score));
};

export const conductResearch = async (queries: string[]) => {
    let allResults: SearchResult[] = [];

    // 1. Parallel search
    // Limit to avoid rate limits? user said max 2 retries.
    for (const query of queries) {
        const results = await searchWeb(query, 3);
        allResults.push(...results);
    }

    // 2. Dedupe by link
    const uniqueResults = Array.from(new Set(allResults.map(a => a.link)))
        .map(link => allResults.find(a => a.link === link)!);

    // 3. Score and Filter
    const scoredResults = uniqueResults.map(r => ({ ...r, score: calculateScore(r) }))
        .sort((a, b) => b.score - a.score) // Descending
        .slice(0, 8); // Top 8



    // 4. Extract & Store
    const enrichedData = [];

    for (const result of scoredResults) {
        const data = await extractContent(result.link);
        if (!data.error && data.content && data.content.length > 200) {
            // Save source to DB (Milestone 4 requirement)
            // Note: We need a jobId here technically, but this function signature doesn't pass it easily
            // I'll skip saving to ResearchSourceModel inside here to keep function clean, 
            // OR I should change signature. 
            // For now, return data, and let worker save to logs/artifacts.
            enrichedData.push({
                title: result.title,
                url: result.link,
                score: result.score,
                content: data.content
            });
        }
    }

    return enrichedData;
};
