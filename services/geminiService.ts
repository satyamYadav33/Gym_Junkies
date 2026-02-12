import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateWorkoutTip = async (goal: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "AI Service Unavailable. Please check your API Key.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-latest',
      contents: `You are an elite fitness coach for a gym called Gym_Junkies. 
      The user has the following goal: "${goal}".
      Provide a short, punchy, and motivating tip (max 2 sentences) to help them achieve this. 
      Tone: High energy, professional, tough love.`,
    });
    return response.text || "Keep pushing! Consistency is key.";
  } catch (error) {
    console.error("Error generating tip:", error);
    return "Stay consistent and trust the process!";
  }
};

export const generatePersonalizedPlan = async (details: string): Promise<string> => {
    const ai = getAiClient();
    if (!ai) return "AI Service Unavailable.";
  
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-latest',
        contents: `Create a mini 3-point action plan for a gym member who says: "${details}".
        Format as a simple HTML list (<ul><li>...</li></ul>) without markdown code blocks. Keep it brief.`,
      });
      return response.text || "Focus on compound movements and progressive overload.";
    } catch (error) {
      console.error("Error generating plan:", error);
      return "Focus on compound movements and progressive overload.";
    }
  };