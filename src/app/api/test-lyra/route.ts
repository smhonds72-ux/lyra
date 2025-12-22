import { NextResponse } from "next/server";
import { groqChatOnce, ChatMessage } from "@/lib/groqClient";

export async function GET() {
  try {
    const messages: ChatMessage[] = [
      { role: "system", content: "You are a friendly bot." },
      { role: "user", content: "Say hi in one short sentence." },
    ];

    const reply = await groqChatOnce(messages);

    return NextResponse.json({ ok: true, reply });
  } catch (error: any) {
    console.error("TEST-LYRA error:", error);
    return NextResponse.json(
      { ok: false, error: String(error?.message ?? error) },
      { status: 500 }
    );
  }
}
