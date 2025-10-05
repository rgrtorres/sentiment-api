import dotenv from 'dotenv'
import { GoogleGenerativeAI } from "@google/generative-ai";
dotenv.config()

// Pega a chave de API da sua variável de ambiente
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Analisa o sentimento de um texto usando o Google Gemini.
 * @param {string} text O texto a ser analisado.
 * @returns {Promise<string>} A etiqueta de sentimento (POSITIVE, NEGATIVE, ou NEUTRAL).
 */
export async function analyzeSentiment(text) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
    Analise o sentimento do seguinte texto.
    Responda com apenas uma única palavra: POSITIVE, NEGATIVE ou NEUTRAL.

    Texto: "${text}"
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const label = response.text().trim().toUpperCase(); 

    if (["POSITIVE", "NEGATIVE", "NEUTRAL"].includes(label)) {
      return label;
    } else {
      console.warn(`Resposta inesperada do Gemini: "${label}"`);
      return "UNKNOWN";
    }

  } catch (error) {
    console.error("Erro ao chamar a API do Gemini:", error);
    return "ERROR";
  }
}

export default analyzeSentiment