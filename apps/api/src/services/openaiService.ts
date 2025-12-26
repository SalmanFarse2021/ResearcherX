import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export const generateText = async (prompt: string): Promise<string> => {
    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7,
        });
        return response.choices[0].message.content || '';
    } catch (error) {
        console.error('OpenAI Generate Text Error:', error);
        throw error;
    }
};

export const generateJSON = async (prompt: string): Promise<any> => {
    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [
                { role: 'system', content: 'You are a helpful assistant that outputs JSON. Return ONLY existing valid JSON, no markdown formatting.' },
                { role: 'user', content: prompt }
            ],
            response_format: { type: 'json_object' },
            temperature: 0.3, // Lower temp for structured data
        });

        const content = response.choices[0].message.content || '{}';
        return JSON.parse(content);
    } catch (error) {
        console.error('OpenAI Generate JSON Error:', error);
        throw error;
    }
};

export const generateEmbedding = async (text: string): Promise<number[]> => {
    try {
        const response = await openai.embeddings.create({
            model: 'text-embedding-3-small',
            input: text,
        });
        return response.data[0].embedding;
    } catch (error) {
        console.error('OpenAI Embedding Error:', error);
        return [];
    }
};
