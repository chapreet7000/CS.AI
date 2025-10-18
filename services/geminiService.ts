import { GoogleGenAI, Chat, Part } from "@google/genai";

// Ensure the API key is available from environment variables
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// The service is now stateless. The chat instance is created and managed
// in the UI component, which allows for proper handling of chat history and new chat sessions.
export const startChat = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash', // This model supports multimodal inputs
    config: {
      systemInstruction: 'You are Cs.Ai, a helpful and professional AI assistant from Cs Academy. Provide clear, concise, and informative answers. Format your responses using markdown where appropriate.',
    },
  });
};

// sendMessageStream now accepts the stateful 'chat' object as a parameter.
export const sendMessageStream = async (chat: Chat, message: string, image?: { mimeType: string, data: string }) => {
  try {
    const messageParts: Part[] = []; // Use Part[] for type safety
    
    if (image) {
      messageParts.push({ inlineData: { mimeType: image.mimeType, data: image.data } });
    }

    // A default prompt is used if an image is provided without any text
    const textPrompt = (image && !message.trim()) ? "Describe this image." : message;
    
    // Add the text part. The Gemini API expects a text part for multimodal prompts,
    // even if the user only provided an image.
    messageParts.push({ text: textPrompt });

    // FIX: The `sendMessageStream` method expects an object with a `message` property,
    // which contains the array of parts. The previous implementation passed the array directly, causing the API error.
    const result = await chat.sendMessageStream({ message: messageParts });
    return result;
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("Failed to get response from AI. Please try again.");
  }
};