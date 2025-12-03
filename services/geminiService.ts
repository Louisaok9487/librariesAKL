import { GoogleGenAI } from "@google/genai";
import { PitchRequest } from "../types";

// Initialize Gemini
// Note: In a real production app, you might proxy this through a backend to hide the key,
// or require the user to input their key for a "Bring Your Own Key" architecture.
// For this demo, we assume the env var is set or the user inputs it.

const getAiClient = () => {
  const apiKey = process.env.API_KEY || ''; 
  if (!apiKey) {
    throw new Error("API Key not found in environment variables.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generatePitch = async (request: PitchRequest): Promise<string> => {
  try {
    const ai = getAiClient();
    
    const prompt = `
      You are an expert business development manager and event coordinator.
      Write a professional, persuasive, and concise cold email to the librarian at ${request.libraryName}.
      
      The goal is to propose an event/partnership: ${request.eventType}.
      
      Key details to include:
      - Target Audience: ${request.targetAudience}
      - Benefits to the Library: ${request.keyBenefits}
      
      Tone: Professional, warm, community-focused, and respectful of their budget/time.
      Structure: Subject line followed by the email body.
      Length: Under 200 words.
      
      Do not include placeholders like "[Your Name]" if you can avoid it, or use generic clear placeholders.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Failed to generate pitch. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `Error generating pitch: ${(error as Error).message}. Please check your API Key configuration.`;
  }
};