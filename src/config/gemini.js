

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

// Default export: async function that takes a prompt and returns the streamed response as a string
export default async function generateGeminiResponse(prompt) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-pro",
  });

  const result = await model.generateContentStream([prompt]);
  let responseText = "";
  for await (const chunk of result.stream) {
    responseText += chunk.text();
  }
  console.log("Response from Gemini:", responseText);
  return responseText;
}