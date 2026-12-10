"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { HeartPulse, Droplets, Activity, Pencil, Trash2, BellRing } from "lucide-react";
import type { Patient } from "@/types/patient";
import type { Alert } from "@/types/alert";
import { RiskBadge, StatusBadge } from "./PatientStatusBadge";
import { TelegramBadge, SeverityBadge } from "@/components/alerts/AlertStatusBadge";
import { formatDateTime, formatDate } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { deletePatient } from "@/lib/patients";
import AlertConfirmation from "@/components/alerts/AlertConfirmation";

export default function PatientProfile({
  patient,
  alerts,
  onChanged,
}: {
  patient: Patient;
  alerts: Alert[];
  onChanged: () => void;
}) {
  const router = useRouter();
  const toast = useToast();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const patientAlerts = alerts.filter((a) => a.patientId === patient.patientId);

  const doDelete = () => {
    deletePatient(patient.id);
    toast("Patient record deleted.", "success");
    router.push("/patients");
  };

  const Info = ({ label, value }: { label: string; value?: string }) => (
    <div>
      <p className="text-[11px] uppercase tracking-wide text-neutral font-semibold">{label}</p>
      <p className="text-sm text-navy mt-0.5">{value || "—"}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-softcyan flex items-center justify-center text-blue text-xl font-bold">
              {patient.fullName.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy flex items-center gap-2">
                {patient.fullName}
                {patient.isDemo && (
                  <span className="rounded bg-modrisk/15 px-2 py-0.5 text-[10px] font-semibold text-[#9a7418]">DEMO DATA</span>
                )}
              </h2>
              <p className="text-sm text-neutral font-mono">{patient.patientId} · Registered {formatDate(patient.createdAt)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <RiskBadge level={patient.riskLevel} />
            <StatusBadge status={patient.monitoringStatus} />
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-100">
          <Info label="Age" value={`${patient.age} years`} />
          <Info label="Gender" value={patient.gender} />
          <Info label="Guardian" value={patient.guardianName} />
          <Info label="Guardian Contact" value={patient.guardianContact} />
          <Info label="Emergency Contact" value={patient.emergencyContact} />
          <Info label="Assigned Nurse" value={patient.assignedNurse} />
          <Info label="Date of Birth" value={formatDate(patient.dateOfBirth)} />
          <Info label="Last Updated" value={formatDate(patient.updatedAt)} />
        </div>
        <div className="flex flex-wrap gap-2 mt-6">
          <Link href={`/patients/${patient.id}?edit=1`}>
            <Button variant="secondary" size="sm"><Pencil size={14} /> Edit Patient</Button>
          </Link>
          <Button variant="secondary" size="sm" onClick={() => setConfirmDelete(true)}>
            <Trash2 size={14} /> Delete
          </Button>
          <Button variant="danger" size="sm" className="ml-auto" onClick={() => setAlertOpen(true)}>
            <BellRing size={14} /> SEND DISTRESS ALERT
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: HeartPulse, label: "Heart Rate", value: "-- BPM", color: "text-highrisk bg-highrisk/10" },
          { icon: Droplets, label: "SpO2", value: "-- %", color: "text-blue bg-softcyan" },
          { icon: Activity, label: "Movement", value: "Not Connected", color: "text-teal bg-mint" },
        ].map((s) => (
          <div key={s.label} className="card p-5">
            <div className="flex items-center gap-3">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${s.color}`}>
                <s.icon size={20} />
              </div>
              <div>
                <p className="text-xs text-neutral">{s.label}</p>
                <p className="text-lg font-bold text-navy">{s.value}</p>
              </div>
            </div>
            <p className="text-[11px] text-neutral mt-3">Awaiting hardware connection — ESP32 integration pending.</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-sm font-bold text-navy mb-4">Care Information</h3>
          <div className="space-y-4">
            <div>
              <p className="text-[11px] uppercase tracking-wide text-neutral font-semibold">Known Triggers</p>
              <p className="text-sm text-navy mt-1">{patient.knownTriggers || "None recorded"}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wide text-neutral font-semibold">Care Notes</p>
              <p className="text-sm text-navy mt-1 whitespace-pre-wrap">{patient.careNotes || "—"}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wide text-neutral font-semibold">Emergency Instructions</p>
              <p className="text-sm text-navy mt-1 whitespace-pre-wrap">{patient.emergencyInstructions || "—"}</p>
            </div>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-navy">Patient Alert History</h3>
          </div>
          {patientAlerts.length === 0 ? (
            <p className="text-sm text-neutral text-center py-10">No alerts recorded for this patient.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-bg/60">
                  <tr>
                    <th className="th">Alert ID</th>
                    <th className="th">Type</th>
                    <th className="th">Severity</th>
                    <th className="th">Time</th>
                    <th className="th">Telegram</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {patientAlerts.map((a) => (
                    <tr key={a.id}>
                      <td className="td font-mono text-xs">{a.id.slice(-8).toUpperCase()}</td>
                      <td className="td text-xs max-w-[160px] truncate">{a.alertType}</td>
                      <td className="td"><SeverityBadge severity={a.severity} /></td>
                      <td className="td text-neutral text-xs">{formatDateTime(a.timestamp)}</td>
                      <td className="td"><TelegramBadge status={a.telegramStatus} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <Modal open={confirmDelete} onClose={() => setConfirmDelete(false)} title="Delete Patient">
        <p className="text-sm text-navy">
          Delete <strong>{patient.fullName}</strong> ({patient.patientId})? This cannot be undone.
        </p>
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="secondary" onClick={() => setConfirmDelete(false)}>Cancel</Button>
          <Button variant="danger" onClick={doDelete}>Delete Record</Button>
        </div>
      </Modal>

      <AlertConfirmation
        open={alertOpen}
        onClose={() => setAlertOpen(false)}
        patient={patient}
        onSent={() => { setAlertOpen(false); onChanged(); toast("Distress alert processed.", "success"); }}
      />
    </div>
  );
}
