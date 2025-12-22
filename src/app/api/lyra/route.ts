import { NextRequest, NextResponse } from "next/server";
import { lyraReplyOnce } from "@/lib/lyraChat";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { history = [], message } = body as {
      history?: { role: "user" | "assistant"; content: string }[];
      message: string;
    };

    const reply = await lyraReplyOnce(history, message);

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("LYRA error:", error);
    return NextResponse.json(
      { error: String((error as any)?.message ?? error) },
      { status: 500 }
    );
  }
}
