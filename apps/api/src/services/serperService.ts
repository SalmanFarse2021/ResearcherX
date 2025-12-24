import axios from 'axios';

const SERPER_API_URL = 'https://google.serper.dev/search';

export const searchWeb = async (query: string) => {
    try {
        const response = await axios.post(
            SERPER_API_URL,
            { q: query, num: 10 },
            {
                headers: {
                    'X-API-KEY': process.env.SERPER_API_KEY,
                    'Content-Type': 'application/json',
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error('Serper API Error:', error);
        throw new Error('Failed to perform web search');
    }
};
