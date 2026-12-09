import { GoogleGenAI } from "@google/genai";
console.log("Gemini API key loaded:", !!process.env.GEMINI_API_KEY);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { productName, category, brand } = await request.json();

    if (!productName) {
      return Response.json(
        { error: "Product name is required" },
        { status: 400 },
      );
    }

    const prompt = `Write an attractive and professional e-commerce product description for:
    
    Product Name: ${productName}
    Category: ${category || "General"}
    Brand: ${brand || "Not specified"}

    Keep it clear, engaging, and concise. Do not invent technical specifications.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    return Response.json({
      description: response.text,
    });
  } catch (error) {
    console.error("Gemini API Error:", error);

    return Response.json(
      { error: "Failed to generate product description" },
      { status: 500 },
    );
  }
}
