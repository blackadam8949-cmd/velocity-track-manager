import { GoogleGenAI } from "@google/genai";
import { EventGroup } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateAiWorkout = async (group: EventGroup, focus: string): Promise<string> => {
  if (!ai) {
    return "API Key missing. Cannot generate workout.";
  }

  try {
    const prompt = `
      You are an expert elite track and field coach. 
      Create a high-performance, detailed workout for the '${group}' event group.
      The specific focus of the session is: '${focus}'.
      
      Format the output clearly with:
      1. Warmup
      2. Main Set (with specific distances, reps, and rest times)
      3. Cooldown
      
      Keep the tone motivating, professional, and concise. Use plain text formatting.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Failed to generate workout. Please try again.";
  }
};

export const analyzeAthleteStats = async (stats: string): Promise<string> => {
  if (!ai) return "API Key missing.";

  try {
     const prompt = `
      Analyze the following recent track stats for an athlete and provide a 2-sentence summary of their trend and one specific area for improvement.
      Stats: ${stats}
    `;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "No analysis available.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Could not analyze stats.";
  }
};
