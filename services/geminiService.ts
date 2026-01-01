
import { GoogleGenAI, Type } from "@google/genai";

/* Use gemini-3-pro-preview for complex reasoning and business data analysis tasks as per developer guidelines */
const MODEL_NAME = 'gemini-3-pro-preview';

export const analyzeBusinessData = async (data: any, prompt: string) => {
  /* Initializing the Google GenAI SDK with the API key from environment variables using named parameters */
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are the UTII SOLUTIONS AI Business Bot, a smart assistant for business growth.
    Your task is to analyze sales, orders, revenue, and stock data provided.
    
    IMPORTANT FORMATTING RULES:
    1. DO NOT use markdown symbols like asterisks (*) or hashes (#).
    2. DO NOT use bullet points with symbols. Use plain text and simple numbering if needed.
    3. Use a professional, clean business tone.
    4. Keep responses concise and easy to read.
    5. Avoid any formatting symbols that look like code or markdown.
    
    The data provided is:
    - Products: ${JSON.stringify(data.products)}
    - Orders: ${JSON.stringify(data.orders)}
    
    Answer natural language questions based only on this internal business data.
    Be professional, concise, and proactive.
  `;

  try {
    /* Calling generateContent directly on ai.models as per the latest @google/genai SDK guidelines */
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    /* Accessing the .text property directly from the response object as per extracting text guidelines */
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am having trouble analyzing the data right now. Please try again later.";
  }
};
