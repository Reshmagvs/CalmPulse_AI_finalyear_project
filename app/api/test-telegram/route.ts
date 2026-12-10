import { NextResponse } from "next/server";
import { buildTestMessage, sendTelegramMessage, isTelegramConfigured } from "@/lib/telegram";

// DEMO ENDPOINT: unauthenticated by design for the prototype.
export async function POST() {
  if (!isTelegramConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Telegram is not configured. Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID on the server." },
      { status: 503 }
    );
  }
  const result = await sendTelegramMessage(buildTestMessage());
  if (result.ok) {
    return NextResponse.json({ ok: true, messageId: result.messageId });
  }
  return NextResponse.json({ ok: false, error: result.error }, { status: 502 });
}
