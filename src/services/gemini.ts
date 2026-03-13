import { GoogleGenAI, ThinkingLevel, Type, Modality } from "@google/genai";

const apiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || (process.env as any).GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const MODELS = {
  PRO: "gemini-1.5-flash", // Switching to Flash as it's more reliable across regions/tiers
  FLASH: "gemini-1.5-flash",
  LITE: "gemini-1.5-flash",
  TTS: "gemini-1.5-flash",
};

export async function chatWithGemini(message: string, history: any[] = [], useThinking = false) {
  const model = MODELS.PRO;
  const config: any = {
    systemInstruction: "You are CareerTech, a world-class career mentor and resume expert. Help users with career advice, resume optimization, and skill roadmaps. Be encouraging, professional, and data-driven.",
  };

  if (useThinking) {
    config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
  }

  const response = await ai.models.generateContent({
    model,
    contents: [...history, { role: "user", parts: [{ text: message }] }],
    config,
  });

  return response.text;
}

export async function fastResponse(message: string) {
  const response = await ai.models.generateContent({
    model: MODELS.LITE,
    contents: [{ role: "user", parts: [{ text: message }] }],
  });
  return response.text;
}

export async function searchGrounding(query: string) {
  const response = await ai.models.generateContent({
    model: MODELS.FLASH,
    contents: [{ role: "user", parts: [{ text: query }] }],
    config: {
      tools: [{ googleSearch: {} }],
    },
  });
  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [],
  };
}

export async function analyzeImage(imageBuffer: string, prompt: string) {
  const response = await ai.models.generateContent({
    model: MODELS.PRO,
    contents: {
      parts: [
        { inlineData: { data: imageBuffer, mimeType: "image/jpeg" } },
        { text: prompt },
      ],
    },
  });
  return response.text;
}

export async function generateSpeech(text: string) {
  const response = await ai.models.generateContent({
    model: MODELS.TTS,
    contents: [{ parts: [{ text }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: "Kore" },
        },
      },
    },
  });

  return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
}

export async function transcribeAudio(base64Audio: string) {
  const response = await ai.models.generateContent({
    model: MODELS.FLASH,
    contents: {
      parts: [
        { inlineData: { data: base64Audio, mimeType: "audio/wav" } },
        { text: "Transcribe this audio exactly." },
      ],
    },
  });
  return response.text;
}
