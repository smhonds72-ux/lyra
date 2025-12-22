import { NextRequest, NextResponse } from "next/server";
import { lyraReplyOnce } from "@/lib/lyraChat";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { history = [], message, perspective } = body;

    if (!message) {
      return NextResponse.json({ error: "No message provided" }, { status: 400 });
    }

    const reply = await lyraReplyOnce(history, message, perspective);
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("LYRA error:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
