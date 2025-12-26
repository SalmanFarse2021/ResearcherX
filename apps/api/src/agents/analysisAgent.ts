import { generateJSON } from '../services/openaiService';

export const analyzeFindings = async (prompt: string, contextData: string) => {
  const systemPrompt = `
    You are an expert analyst. 
    Write a comprehensive research report for the user's topic based ONLY on the provided context.
    
    Topic: ${prompt}
    
    Structure the report as a JSON object with this schema:
    {
      "executiveSummary": "string",
      "keyFindings": [
        { "point": "string", "citations": ["1", "2"] }
      ],
      "analysis": "string (markdown allowed, use inline citations [1])",
      "conclusion": "string",
      "references": [
        { 
          "id": "1", 
          "title": "string", 
          "url": "string",
          "credibilityScore": number // 0-100 based on source quality
        }
      ],
      "followUpQuestions": ["string", "string", "string"]
    }
    
    CRITICAL INSTRUCTIONS:
    1. CITE SOURCES: You must cite your sources using [1], [2] format in the text.
    2. CREDIBILITY SCORE: Evaluate each source's credibility (0-100) based on domain (.gov/.edu = high) and content quality.
       - High (80-100): Academic, Government, Major News
       - Medium (50-79): Industry blogs, Company sites
       - Low (0-49): Social media, discussion forums
    3. FOLLOW-UP QUESTIONS: Generate exactly 3 distinct follow-up questions strategies to engage the user:
       - "Want a deeper technical comparison?" (Technical/Deep Dive)
       - "Should I focus on pricing trends?" (Specific Aspect)
       - "Compare by region?" (Broader Context/Alternative)
    4. Use the Source [N] labels provided in the Context Data.
    
    Context Data:
    ${contextData}
  `;

  try {
    return await generateJSON(systemPrompt);
  } catch (e: any) {
    console.error('Analysis Failed:', e);
    return {
      executiveSummary: `Failed to generate report. Error: ${e.message}`,
      keyFindings: [],
      analysis: `An error occurred during analysis logic: ${e.message}`,
      conclusion: 'Please try again.',
      references: [],
      followUpQuestions: []
    };
  }
};
