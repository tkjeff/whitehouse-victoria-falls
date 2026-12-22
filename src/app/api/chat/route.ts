import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const { message } = await req.json();
  return NextResponse.json({ reply: "Thanks. Our assistant captures project details and sends them to WhatsApp +263 784 307 443. You said: " + (message || "") });
}
