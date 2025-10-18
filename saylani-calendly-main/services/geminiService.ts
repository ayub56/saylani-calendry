
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Using a mock response.");
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

const MOCK_RESPONSE = "This is a mock response. Please set your API_KEY to get real answers from Gemini. The Saylani Roti Bank is a charitable initiative that provides free meals to those in need across various locations in Pakistan. It operates through a network of distribution points and mobile vans to ensure food reaches the underprivileged.";

export const getGeminiResponse = async (prompt: string): Promise<string> => {
  if (!ai) {
    return new Promise(resolve => setTimeout(() => resolve(MOCK_RESPONSE), 500));
  }

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching from Gemini API:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
};
