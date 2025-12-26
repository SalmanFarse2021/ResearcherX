import { getPineconeClient } from '../lib/pinecone';
import { generateEmbedding } from '../services/openaiService';

const INDEX_NAME = process.env.PINECONE_INDEX_NAME || 'research-agent';

// Helper to chunk text
const chunkText = (text: string, chunkSize = 500): string[] => {
    const words = text.split(' ');
    const chunks = [];
    for (let i = 0; i < words.length; i += chunkSize) {
        chunks.push(words.slice(i, i + chunkSize).join(' '));
    }
    return chunks;
};

export const upsertResearchMemory = async (jobId: string, userId: string, prompt: string, content: string) => {
    const pinecone = getPineconeClient();
    if (!pinecone) return;

    try {
        const index = pinecone.index(INDEX_NAME);
        const chunks = chunkText(content);



        const vectors = await Promise.all(chunks.map(async (chunk, i) => {
            const embedding = await generateEmbedding(chunk);
            if (!embedding.length) return null;

            return {
                id: `${jobId}_${i}`,
                values: embedding,
                metadata: {
                    jobId,
                    userId,
                    prompt,
                    text: chunk.slice(0, 1000) // Store subset or full text if meta size permits
                }
            };
        }));

        const validVectors = vectors.filter(v => v !== null) as any[];
        if (validVectors.length > 0) {
            await index.upsert(validVectors);
        }
    } catch (error) {
        console.error('Memory Upsert Error:', error);
    }
};

export const queryRelevantMemory = async (userId: string, prompt: string, topK = 3) => {
    const pinecone = getPineconeClient();
    if (!pinecone) return [];

    try {
        const embedding = await generateEmbedding(prompt);
        if (!embedding.length) return [];

        const index = pinecone.index(INDEX_NAME);
        const result = await index.query({
            vector: embedding,
            topK,
            filter: { userId }, // Data Isolation
            includeMetadata: true
        });

        return result.matches.map(m => ({
            score: m.score,
            text: m.metadata?.text as string,
            jobId: m.metadata?.jobId as string
        }));

    } catch (error) {
        console.error('Memory Query Error:', error);
        return [];
    }
};
