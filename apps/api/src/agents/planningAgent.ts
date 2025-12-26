import { generateJSON } from '../services/openaiService';

export const planResearch = async (prompt: string, depth: string) => {
  const queryCount = depth === 'deep' ? 5 : (depth === 'quick' ? 1 : 3);

  const systemPrompt = `
    You are a research planning agent. 
    Break down the user's research topic into ${queryCount} specific sub-questions or search queries.
    Return ONLY a JSON object: { "queries": ["query 1", "query 2"...] }
    User Topic: ${prompt}
  `;

  try {
    const result = await generateJSON(systemPrompt);
    return result.queries || [prompt];
  } catch (e) {
    return [prompt]; // Fallback
  }
};
