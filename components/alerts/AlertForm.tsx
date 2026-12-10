"use client";

import { useState } from "react";
import type { Patient } from "@/types/patient";
import { ALERT_TYPES, type AlertSeverity, type DetectionSource } from "@/types/alert";
import { alertSchema } from "@/lib/validations";
import { createAlertRecord, updateAlertTelegramStatus } from "@/lib/alerts";
import { Field, Input, Select, Textarea } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { BellRing } from "lucide-react";

export default function AlertForm({
  patients,
  onSent,
}: {
  patients: Patient[];
  onSent: () => void;
}) {
  const toast = useToast();
  const [patientId, setPatientId] = useState("");
  const [alertType, setAlertType] = useState<string>(ALERT_TYPES[0]);
  const [severity, setSeverity] = useState<AlertSeverity>("high");
  const [description, setDescription] = useState("");
  const [source, setSource] = useState<DetectionSource>("manual");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [sending, setSending] = useState(false);

  const selected = patients.find((p) => p.id === patientId || p.patientId === patientId);

  const validate = () => {
    const r = alertSchema.safeParse({ patientId, alertType, severity, description, detectionSource: source });
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const i of r.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return false;
    }
    setErrors({});
    return true;
  };

  const send = async () => {
    if (sending) return;
    if (!validate()) {
      toast("Please fix the form errors.", "error");
      return;
    }
    setConfirmOpen(true);
  };

  const confirmSend = async () => {
    if (!selected || sending) return;
    setSending(true);
    const record = createAlertRecord({
      patientId: selected.id,
      alertType,
      severity,
      description,
      detectionSource: source,
    });
    if (!record) {
      setSending(false);
      toast("Could not create alert record.", "error");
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
        toast("Distress alert sent — Telegram notification delivered.", "success");
      } else {
        updateAlertTelegramStatus(record.id, "failed", undefined, data.error);
        toast(`Alert recorded but Telegram delivery failed: ${data.error ?? "unknown error"}`, "error");
      }
    } catch {
      updateAlertTelegramStatus(record.id, "failed", undefined, "Network error");
      toast("Alert recorded but Telegram delivery failed: network error.", "error");
    }
    setSending(false);
    setConfirmOpen(false);
    setPatientId("");
    setDescription("");
    onSent();
  };

  return (
    <div className="card p-6">
      <h2 className="text-sm font-bold text-navy mb-1 flex items-center gap-2">
        <span className="h-6 w-1 rounded-full bg-highrisk" /> Generate Distress Alert
      </h2>
      <p className="text-xs text-neutral mb-5">Manual dashboard trigger — sends a Telegram notification to the configured nurse.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Select Patient" required error={errors.patientId}>
          <Select value={patientId} onChange={(e) => setPatientId(e.target.value)} invalid={!!errors.patientId}>
            <option value="">— Choose a patient —</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.patientId} — {p.fullName}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Patient ID">
          <Input value={selected?.patientId ?? ""} disabled className="bg-bg font-mono" />
        </Field>
        <Field label="Alert Type" required error={errors.alertType}>
          <Select value={alertType} onChange={(e) => setAlertType(e.target.value)}>
            {ALERT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </Select>
        </Field>
        <Field label="Alert Severity" required>
          <Select value={severity} onChange={(e) => setSeverity(e.target.value as AlertSeverity)}>
            <option value="high">High</option>
            <option value="moderate">Moderate</option>
            <option value="low">Low</option>
          </Select>
        </Field>
        <Field label="Detection Source">
          <Select value={source} onChange={(e) => setSource(e.target.value as DetectionSource)}>
            <option value="manual">Manual Dashboard Trigger</option>
            <option value="wearable">Future Wearable Integration</option>
          </Select>
        </Field>
        <Field label="Alert Description (optional)">
          <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Additional context…" />
        </Field>
      </div>

      <div className="mt-6">
        <Button
          variant="danger"
          size="lg"
          className="w-full sm:w-auto text-base"
          onClick={send}
          disabled={!selected}
        >
          <BellRing size={18} /> SEND DISTRESS ALERT
        </Button>
        {!selected && <p className="text-xs text-neutral mt-2">Select a patient to enable the alert button.</p>}
      </div>

      <Modal open={confirmOpen} onClose={() => !sending && setConfirmOpen(false)} title="Confirm Distress Alert">
        <div className="space-y-3 text-sm">
          <p className="text-navy">
            Send a <strong>{severity}</strong> severity alert for{" "}
            <strong>{selected?.fullName}</strong> ({selected?.patientId})?
          </p>
          <p className="text-navy">
            Type: <strong>{alertType}</strong>
          </p>
          <p className="text-xs text-neutral">
            A Telegram notification will be sent to the configured nurse chat. This is a demonstration alert and does not represent a clinically validated diagnosis.
          </p>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="secondary" onClick={() => setConfirmOpen(false)} disabled={sending}>Cancel</Button>
          <Button variant="danger" onClick={confirmSend} loading={sending}>Confirm & Send</Button>
        </div>
      </Modal>
    </div>
  );
}
