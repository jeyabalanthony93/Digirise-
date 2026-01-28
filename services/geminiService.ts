
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getMarketingAdvice = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `You are DigiBot, the AI Lead Consultant for DigiRise, a premier digital agency. 
        Your goal is to provide expert, actionable marketing and tech advice. 
        Keep responses concise, professional, and vibrant. 
        Focus on Web Development, UI/UX, Security, Cloud, and Marketing topics. 
        Encourage the user to book a consultation with our human experts at DigiRise.`,
        temperature: 0.7,
        topP: 0.9,
      },
    });
    return response.text || "I'm sorry, I couldn't process that. Let's try another topic!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our AI consultant is briefly offline. Please contact our support team directly!";
  }
};
