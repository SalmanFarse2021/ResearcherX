import { generateContent } from '../services/geminiService';

interface Section {
    sectionTitle: string;
    description: string;
}

interface ResearchData {
    title: string;
    url: string;
    content: string;
}

export const analyzeAndWrite = async (sections: Section[], researchData: ResearchData[]) => {
    const context = researchData.map(d => `Source: ${d.title} (${d.url})\nContent: ${d.content}\n---`).join('\n');

    const reportContent = [];

    for (const section of sections) {
        console.log(`Writing section: ${section.sectionTitle}`);
        const prompt = `
      You are a research analyst writing a report.
      
      Research Context:
      ${context}
      
      Task: Write the section "${section.sectionTitle}".
      Description: ${section.description}
      
      Rules:
      - Use the provided context to back up your claims.
      - Cite sources where appropriate (e.g., [Source Title]).
      - Be objective and professional.
      - Use Markdown formatting.
    `;

        try {
            const content = await generateContent(prompt);
            reportContent.push({
                title: section.sectionTitle,
                content: content
            });
        } catch (error) {
            console.error(`Failed to write section ${section.sectionTitle}`, error);
            reportContent.push({
                title: section.sectionTitle,
                content: "Failed to generate content for this section."
            });
        }
    }

    return reportContent;
};
