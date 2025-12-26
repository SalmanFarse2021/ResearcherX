import axios from 'axios';

export interface SearchResult {
    title: string;
    link: string;
    snippet: string;
}

export const searchWeb = async (query: string, limit = 5): Promise<SearchResult[]> => {
    try {
        const response = await axios.post(
            'https://google.serper.dev/search',
            { q: query, num: limit },
            {
                headers: {
                    'X-API-KEY': process.env.SERPER_API_KEY,
                    'Content-Type': 'application/json'
                },
                timeout: 10000 // 10s timeout
            }
        );

        if (!response.data.organic) return [];

        return response.data.organic.map((item: any) => ({
            title: item.title,
            link: item.link,
            snippet: item.snippet
        }));

    } catch (error) {
        console.error('Serper Search Fail:', error);
        return [];
    }
};
