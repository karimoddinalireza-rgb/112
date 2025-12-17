import { GoogleGenAI, Type } from "@google/genai";
import { AIParseResult } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const parseProductDescription = async (description: string): Promise<AIParseResult | null> => {
  if (!apiKey) {
    console.warn("API Key is missing for Gemini");
    return null;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Extract product details from this Persian description: "${description}". If stock is not mentioned, assume 10. If category is not clear, guess it.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Product name in Persian" },
            price: { type: Type.NUMBER, description: "Price in Toman (numeric)" },
            category: { type: Type.STRING, description: "Category name in Persian" },
            stock: { type: Type.NUMBER, description: "Quantity in stock" }
          },
          required: ["name", "price", "category", "stock"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    
    return JSON.parse(text) as AIParseResult;
  } catch (error) {
    console.error("Error parsing product with Gemini:", error);
    return null;
  }
};