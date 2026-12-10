"use client";

import type { Patient } from "@/types/patient";
import type { AlertInput } from "@/types/alert";
import { createAlertRecord, updateAlertTelegramStatus } from "@/lib/alerts";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { useState } from "react";
import { useToast } from "@/components/ui/Toast";

export default function AlertConfirmation({
  open,
  onClose,
  patient,
  onSent,
}: {
  open: boolean;
  onClose: () => void;
  patient: Patient;
  onSent: () => void;
}) {
  const toast = useToast();
  const [sending, setSending] = useState(false);

  const send = async () => {
    if (sending) return;
    setSending(true);
    const input: AlertInput = {
      patientId: patient.id,
      alertType: "Manual Emergency Alert",
      severity: "high",
      description: "Triggered from patient profile.",
      detectionSource: "manual",
    };
    const record = createAlertRecord(input);
    if (!record) {
      setSending(false);
      toast("Could not create alert.", "error");
      return;
    }
    try {
      const res = await fetch("/api/send-alert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ alertId: record.id }),
      });
      const data = await res.json();
      if (data.ok) {
        updateAlertTelegramStatus(record.id, "sent", data.messageId);
        toast("Distress alert sent via Telegram.", "success");
      } else {
        updateAlertTelegramStatus(record.id, "failed", undefined, data.error);
        toast(`Telegram delivery failed: ${data.error ?? "unknown error"}`, "error");
      }
    } catch {
      updateAlertTelegramStatus(record.id, "failed", undefined, "Network error");
      toast("Telegram delivery failed: network error.", "error");
    }
    setSending(false);
    onSent();
  };

  return (
    <Modal open={open} onClose={() => !sending && onClose()} title="Send Distress Alert">
      <p className="text-sm text-navy">
        Send a <strong>high severity</strong> manual emergency alert for{" "}
        <strong>{patient.fullName}</strong> ({patient.patientId}) to the nurse&apos;s Telegram?
      </p>
      <div className="flex justify-end gap-2 mt-6">
        <Button variant="secondary" onClick={onClose} disabled={sending}>Cancel</Button>
        <Button variant="danger" onClick={send} loading={sending}>Confirm & Send</Button>
      </div>
    </Modal>
  );
}
