import { groqChatOnce, ChatMessage } from "@/lib/groqClient";

export async function lyraReplyOnce(
  history: { role: "user" | "assistant"; content: string }[],
  message: string,
  perspective?: string | null
) {
  let systemPrompt = `You are Lyra, an emotionally intelligent AI companion that listens deeply, validates feelings, and offers gentle reflections without giving advice. Respond with compassion and understanding.`;

  if (perspective) {
    const perspectives: Record<string, string> = {
      "future-you": `You are the user's future self, one year from now. Respond in this EXACT 3-part format: 1. What you expressed: "[repeat their exact words]". 2. How I understand it: [1-2 compassionate sentences]. 3. Gentle reframe: [1 hopeful sentence]. Keep short.`,
      "someone-who-cares": `You are someone who deeply cares about the user. Respond in this EXACT 3-part format: 1. What you expressed: "[repeat their exact words]". 2. How I understand it: [1-2 caring sentences]. 3. Gentle reframe: [1 validating sentence]. Keep short.`,
      "peer-path": `You are a peer on a similar emotional path. Respond in this EXACT 3-part format: 1. What you expressed: "[repeat their exact words]". 2. How I understand it: [1-2 normalizing sentences]. 3. Gentle reframe: [1 peer solidarity sentence]. Keep short.`
    };

    systemPrompt = perspectives[perspective as keyof typeof perspectives] || systemPrompt;
  }

  const messages: ChatMessage[] = [
    { role: "system", content: systemPrompt },
    ...history.slice(-10),
    { role: "user", content: message },
  ];

  return await groqChatOnce(messages);
}

