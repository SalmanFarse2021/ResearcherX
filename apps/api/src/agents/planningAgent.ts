import { generateJSON } from '../services/geminiService';

export const planResearch = async (prompt: string) => {
    const planningPrompt = `
    You are a senior research analyst. 
    Analyze the following research request and break it down into a research plan.
    Request: "${prompt}"

    Output a JSON object with this structure:
    {
      "searchQueries": ["query 1", "query 2", ...],
      "reportStructure": [
        { "sectionTitle": "Section Name", "description": "What to cover in this section" }
      ]
    }
    
    Ensure the queries are diverse and targeted to gather comprehensive information.
    The report structure should be logical and cover all aspects of the request.
  `;

    try {
        const planJSON = await generateJSON(planningPrompt);
        return JSON.parse(planJSON);
    } catch (error) {
        console.error('Error in planning phase:', error);
        throw new Error('Failed to create research plan');
    }
};
