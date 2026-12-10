export type AlertSeverity = "high" | "moderate" | "low";
export type DetectionSource = "manual" | "wearable";
export type TelegramStatus = "pending" | "sent" | "failed";

export const ALERT_TYPES = [
  "Potential Sensory Overload",
  "Unusual Movement Pattern",
  "Elevated Heart Rate",
  "Manual Emergency Alert",
  "Other",
] as const;

export type AlertType = (typeof ALERT_TYPES)[number];

export interface Alert {
  id: string;
  patientId: string;
  patientName: string;
  alertType: string;
  severity: AlertSeverity;
  description?: string;
  detectionSource: DetectionSource;
  telegramStatus: TelegramStatus;
  telegramMessageId?: number;
  telegramError?: string;
  timestamp: string;
}

export interface AlertInput {
  patientId: string;
  alertType: string;
  severity: AlertSeverity;
  description?: string;
  detectionSource: DetectionSource;
}
