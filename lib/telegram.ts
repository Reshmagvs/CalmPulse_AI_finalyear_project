import type { Alert } from "@/types/alert";

/**
 * Server-side Telegram integration.
 * Credentials are read exclusively from server-side environment variables.
 * This module must never be imported into client components.
 */

export interface TelegramConfig {
  botToken: string | undefined;
  chatId: string | undefined;
}

export function getTelegramConfig(): TelegramConfig {
  return {
    botToken: process.env.TELEGRAM_BOT_TOKEN,
    chatId: process.env.TELEGRAM_CHAT_ID,
  };
}

export function isTelegramConfigured(): boolean {
  const { botToken, chatId } = getTelegramConfig();
  return Boolean(botToken && chatId);
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function buildAlertMessage(alert: Alert): string {
  const lines = [
    "🚨 <b>CALMPULSE AI – DISTRESS ALERT</b>",
    "",
    "A potential distress event has been reported.",
    "",
    "<b>PATIENT DETAILS</b>",
    `Patient ID: ${escapeHtml(alert.patientId)}`,
    `Patient Name: ${escapeHtml(alert.patientName)}`,
    "",
    "<b>ALERT DETAILS</b>",
    `Alert Type: ${escapeHtml(alert.alertType)}`,
    `Severity: ${escapeHtml(alert.severity)}`,
    `Detection Source: ${alert.detectionSource === "manual" ? "Manual Dashboard" : "Wearable Device"}`,
    `Time: ${escapeHtml(new Date(alert.timestamp).toLocaleString("en-IN"))}`,
  ];
  if (alert.description) {
    lines.push(`Description: ${escapeHtml(alert.description)}`);
  }
  lines.push(
    "",
    "<b>ACTION REQUIRED</b>",
    "Please check on the individual and follow the prescribed care instructions.",
    "",
    "<i>This is a demonstration alert and does not represent a clinically validated diagnosis.</i>"
  );
  return lines.join("\n");
}

export function buildTestMessage(): string {
  return [
    "🚨 <b>CALMPULSE AI – DISTRESS ALERT</b>",
    "",
    "<b>PATIENT DETAILS</b>",
    "Patient ID: CP-DEMO",
    "Patient Name: Demo Patient",
    "",
    "<b>ALERT DETAILS</b>",
    "Alert Type: Autism Panic Attack",
    "Severity: HIGH",
    "Detection Source: Manual Dashboard",
    `Time: ${escapeHtml(new Date().toLocaleString("en-IN"))}`,
    "Description: Patient exhibiting signs of acute distress — rapid breathing, withdrawal, and repetitive behaviors. Immediate intervention recommended.",
    "",
    "<b>ACTION REQUIRED</b>",
    "Please check on the individual and follow the prescribed care instructions.",
    "",
    "<i>This is a demonstration alert and does not represent a clinically validated diagnosis.</i>",
  ].join("\n");
}

export interface TelegramResult {
  ok: boolean;
  messageId?: number;
  error?: string;
}

export async function sendTelegramMessage(text: string): Promise<TelegramResult> {
  const { botToken, chatId } = getTelegramConfig();
  if (!botToken || !chatId) {
    return { ok: false, error: "Telegram is not configured. Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID." };
  }
  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
    const data = (await res.json()) as {
      ok: boolean;
      result?: { message_id: number };
      description?: string;
    };
    if (data.ok && data.result) {
      return { ok: true, messageId: data.result.message_id };
    }
    return { ok: false, error: data.description ?? `Telegram API error (HTTP ${res.status})` };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error contacting Telegram",
    };
  }
}
