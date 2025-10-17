import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function GET(req: NextRequest) {
  const session = await openai.realtime.sessions.create({
    model: "gpt-4o-realtime-preview",
    voice: "verse",
  });

  return NextResponse.json(session);
}
