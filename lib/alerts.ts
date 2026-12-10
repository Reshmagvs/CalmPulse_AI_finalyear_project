import type { Alert, AlertInput } from "@/types/alert";
import { readJSON, writeJSON, STORAGE_KEYS } from "./storage";
import { generateId } from "./utils";
import { getPatientById } from "./patients";

export function getAlerts(): Alert[] {
  return readJSON<Alert[]>(STORAGE_KEYS.alerts, []);
}

export function saveAlerts(alerts: Alert[]): void {
  writeJSON(STORAGE_KEYS.alerts, alerts);
}

export function createAlertRecord(input: AlertInput): Alert | null {
  const patient = getPatientById(input.patientId);
  if (!patient) return null;
  const alert: Alert = {
    id: generateId("alt"),
    patientId: patient.patientId,
    patientName: patient.fullName,
    alertType: input.alertType,
    severity: input.severity,
    description: input.description?.trim() || undefined,
    detectionSource: input.detectionSource,
    telegramStatus: "pending",
    timestamp: new Date().toISOString(),
  };
  saveAlerts([alert, ...getAlerts()]);
  return alert;
}

export function updateAlertTelegramStatus(
  alertId: string,
  status: "sent" | "failed",
  messageId?: number,
  error?: string
): void {
  const alerts = getAlerts();
  const idx = alerts.findIndex((a) => a.id === alertId);
  if (idx === -1) return;
  alerts[idx] = {
    ...alerts[idx],
    telegramStatus: status,
    telegramMessageId: messageId,
    telegramError: error,
  };
  saveAlerts(alerts);
}
