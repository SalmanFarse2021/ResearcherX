import { searchWeb } from '../services/serperService';
import { extractContent } from './extractionAgent';

export const researchTask = async (queries: string[]) => {
    let aggregatedContent = [];

    // Deduplicate sources by URL
    const uniqueUrls = new Set();

    for (const query of queries) {
        console.log(`Searching for: ${query}`);
        const searchResults = await searchWeb(query);

        // Take top 3 organic results per query
        if (searchResults.organic) {
            for (const result of searchResults.organic.slice(0, 3)) {
                if (!uniqueUrls.has(result.link)) {
                    uniqueUrls.add(result.link);

                    console.log(`Scraping: ${result.link}`);
                    const content = await extractContent(result.link);

                    if (content && content.length > 500) { // Filter out empty/thin pages
                        aggregatedContent.push({
                            title: result.title,
                            url: result.link,
                            content: content.slice(0, 10000) // Limit content size per page to avoid token limits
                        });
                    }
                }
            }
        }
    }

    return aggregatedContent;
};
