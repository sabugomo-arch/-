import { GoogleGenAI, Type } from "@google/genai";
import { LinkAnalysisResult, Language } from "../types";

// NOTE: When using Vite locally, use `import.meta.env.VITE_API_KEY`.
// For this environment, we fallback to process.env.API_KEY.
// const apiKey = import.meta.env.VITE_API_KEY; 
const apiKey = process.env.API_KEY;

const ai = new GoogleGenAI({ apiKey: apiKey });

const getLanguageName = (lang: Language): string => {
  switch (lang) {
    case 'ja': return 'Japanese';
    case 'zh': return 'Simplified Chinese';
    case 'ko': return 'Korean';
    default: return 'English';
  }
};

export const analyzeUrl = async (url: string, lang: Language): Promise<LinkAnalysisResult> => {
  try {
    const langName = getLanguageName(lang);
    const prompt = `
      Analyze the following URL string: "${url}".
      
      I am building a "Link Launcher" dashboard. 
      Please extract or infer the following metadata to create a "Short Shortcut" card.
      
      IMPORTANT: The output content (title, description, category) MUST be in ${langName}.

      1. A very short, punchy title (max 15 characters, suitable for a button label).
      2. A brief description of what this page likely contains (max 1 sentence).
      3. A single, most relevant emoji representing the content or website type.
      4. A generic category (e.g., "Social", "Work", "Video", "News", "Dev", "Shopping", "Other").

      Return the result in JSON format.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Short title (max 15 chars)" },
            description: { type: Type.STRING, description: "Brief description" },
            emoji: { type: Type.STRING, description: "Single emoji" },
            category: { type: Type.STRING, description: "Category" },
          },
          required: ["title", "description", "emoji", "category"],
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("Empty response from Gemini");
    }

    return JSON.parse(jsonText) as LinkAnalysisResult;

  } catch (error) {
    console.error("Gemini analysis failed:", error);
    // Fallback
    return {
      title: "Link",
      description: "---",
      emoji: "🔗",
      category: "Other"
    };
  }
};