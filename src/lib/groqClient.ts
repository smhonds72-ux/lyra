// src/lib/groqClient.ts
import Groq from "groq-sdk";

export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export const LYRA_MODEL = "llama-3.1-8b-instant";

function getGroqClient() {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is not set in environment variables.");
  }

  return new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });
}

export async function groqChatOnce(messages: ChatMessage[]): Promise<string> {
  const groq = getGroqClient();

  const completion = await groq.chat.completions.create({
    model: LYRA_MODEL,
    messages,
    temperature: 0.7,
    max_tokens: 1024,
  });

  const content = completion.choices?.[0]?.message?.content;
  return content ?? "";
}
