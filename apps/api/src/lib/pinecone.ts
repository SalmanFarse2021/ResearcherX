import { Pinecone } from '@pinecone-database/pinecone';

let pinecone: Pinecone | null = null;

export const getPineconeClient = () => {
    if (pinecone) return pinecone;

    const apiKey = process.env.PINECONE_API_KEY;
    if (!apiKey) {
        console.warn('PINECONE_API_KEY missing, memory features disabled.');
        return null;
    }

    try {
        pinecone = new Pinecone({ apiKey });
        return pinecone;
    } catch (error) {
        console.error('Pinecone Init Error:', error);
        return null;
    }
};
