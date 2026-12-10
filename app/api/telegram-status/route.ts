import { NextResponse } from "next/server";
import { isTelegramConfigured, getTelegramConfig } from "@/lib/telegram";

export async function GET() {
  const { botToken, chatId } = getTelegramConfig();
  return NextResponse.json({
    configured: isTelegramConfigured(),
    botTokenSet: Boolean(botToken),
    chatIdSet: Boolean(chatId),
  });
}
