import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAlerts } from "@/lib/alerts";
import { buildAlertMessage, sendTelegramMessage, isTelegramConfigured } from "@/lib/telegram";

const bodySchema = z.object({
  alertId: z.string().min(1),
});

// DEMO ENDPOINT: unauthenticated by design for the prototype.
// A production deployment must add authentication before use.
export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "alertId is required" }, { status: 400 });
  }

  const alert = getAlerts().find((a) => a.id === parsed.data.alertId);
  if (!alert) {
    return NextResponse.json({ ok: false, error: "Alert not found" }, { status: 404 });
  }

  // Duplicate-delivery protection: don't resend an already-sent alert.
  if (alert.telegramStatus === "sent") {
    return NextResponse.json({ ok: true, messageId: alert.telegramMessageId, alreadySent: true });
  }

  if (!isTelegramConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Telegram is not configured. Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID on the server." },
      { status: 503 }
    );
  }

  const result = await sendTelegramMessage(buildAlertMessage(alert));
  if (result.ok) {
    return NextResponse.json({ ok: true, messageId: result.messageId });
  }
  return NextResponse.json({ ok: false, error: result.error }, { status: 502 });
}
