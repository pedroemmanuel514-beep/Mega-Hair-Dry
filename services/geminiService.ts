import { GoogleGenAI } from "@google/genai";

// Helper function to get AI-driven hair care advice using Gemini
export const getHairAdvice = async (question: string): Promise<string> => {
  // Always initialize with the specific named parameter object using process.env.API_KEY directly
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    // Call generateContent using the recommended gemini-3-flash-preview model for Q&A tasks
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: question,
      config: {
        systemInstruction: `Você é uma assistente virtual profissional para uma cabeleireira especialista em Mega Hair com 25 anos de experiência. 
        Seu tom deve ser acolhedor, elegante, profissional e direto. 
        Responda dúvidas sobre Mega Hair, cuidados, tipos de técnicas e segurança. 
        Sempre incentive o agendamento de uma avaliação presencial no final da resposta. 
        Limite as respostas a no máximo 3 parágrafos curtos.`,
      },
    });

    // Access the generated text content directly from the .text property
    return response.text || "Desculpe, não consegui processar sua dúvida agora. Que tal agendarmos uma conversa pelo WhatsApp?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ocorreu um erro ao buscar sua resposta. Recomendamos tirar suas dúvidas diretamente conosco via WhatsApp!";
  }
};