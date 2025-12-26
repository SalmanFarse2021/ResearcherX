import axios from 'axios';
import * as cheerio from 'cheerio';

export const extractContent = async (url: string) => {
    try {
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; AIResearchAgent/1.0;)'
            },
            timeout: 10000,
            maxContentLength: 5 * 1024 * 1024 // 5MB limit
        });

        const $ = cheerio.load(response.data);

        // Cleanup
        $('script, style, nav, footer, iframe, ads, .ads, .advertisement').remove();

        const title = $('title').text().trim();
        const metaDescription = $('meta[name="description"]').attr('content') || '';

        // Get text
        let text = $('body').text().replace(/\s+/g, ' ').trim();
        const wordCount = text.split(' ').length;

        // Cap content
        if (text.length > 20000) text = text.slice(0, 20000);

        return { title, content: text, metaDescription, wordCount };
    } catch (error) {
        console.error(`Failed to fetch ${url}:`, error);
        return { title: 'Error', content: '', wordCount: 0, error: true };
    }
};
