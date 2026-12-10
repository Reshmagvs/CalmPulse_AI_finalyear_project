"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Patient, PatientInput, Gender, RiskLevel, MonitoringStatus } from "@/types/patient";
import { validatePatient } from "@/lib/validations";
import { createPatient, updatePatient, getPatients } from "@/lib/patients";
import { calculateAge } from "@/lib/utils";
import { Field, Input, Select, Textarea } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

const empty: PatientInput = {
  fullName: "",
  dateOfBirth: "",
  gender: "Male",
  guardianName: "",
  guardianContact: "",
  emergencyContact: "",
  assignedNurse: "",
  riskLevel: "moderate",
  monitoringStatus: "active",
  knownTriggers: "",
  careNotes: "",
  emergencyInstructions: "",
};

export default function PatientForm({
  initial,
  patientId,
}: {
  initial?: Patient;
  patientId?: string;
}) {
  const router = useRouter();
  const toast = useToast();
  const [form, setForm] = useState<PatientInput>(
    initial
      ? {
          fullName: initial.fullName,
          dateOfBirth: initial.dateOfBirth,
          gender: initial.gender,
          guardianName: initial.guardianName,
          guardianContact: initial.guardianContact,
          emergencyContact: initial.emergencyContact,
          assignedNurse: initial.assignedNurse,
          riskLevel: initial.riskLevel,
          monitoringStatus: initial.monitoringStatus,
          knownTriggers: initial.knownTriggers ?? "",
          careNotes: initial.careNotes ?? "",
          emergencyInstructions: initial.emergencyInstructions ?? "",
        }
      : empty
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof PatientInput>(key: K, value: PatientInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const age = form.dateOfBirth ? calculateAge(form.dateOfBirth) : null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validatePatient(form);
    if (!result.success) {
      setErrors(result.errors);
      toast("Please fix the highlighted fields.", "error");
      return;
    }
    setSaving(true);
    if (patientId) {
      const updated = updatePatient(patientId, result.data);
      setSaving(false);
      if (updated) {
        toast("Patient record updated.", "success");
        router.push(`/patients/${updated.id}`);
      } else {
        toast("Patient not found.", "error");
      }
    } else {
      const created = createPatient(result.data);
      setSaving(false);
      toast(`Patient ${created.patientId} registered successfully.`, "success");
      router.push(`/patients/${created.id}`);
    }
  };

  const nextCode = patientId ? null : `CP-${String(getPatients().length + 1).padStart(3, "0")}`;

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="card p-6">
        <h2 className="text-sm font-bold text-navy mb-4 flex items-center gap-2">
          <span className="h-6 w-1 rounded-full bg-blue" /> Personal Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Patient ID" hint="Auto-generated on save">
            <Input value={nextCode ?? initial?.patientId ?? ""} disabled className="bg-bg" />
          </Field>
          <Field label="Full Name" required error={errors.fullName}>
            <Input value={form.fullName} onChange={(e) => set("fullName", e.target.value)} invalid={!!errors.fullName} placeholder="e.g. Aarav Sharma" />
          </Field>
          <Field label="Date of Birth" required error={errors.dateOfBirth}>
            <Input type="date" value={form.dateOfBirth} onChange={(e) => set("dateOfBirth", e.target.value)} invalid={!!errors.dateOfBirth} max={new Date().toISOString().slice(0, 10)} />
          </Field>
          <Field label="Age" hint="Calculated automatically">
            <Input value={age !== null ? `${age} years` : "—"} disabled className="bg-bg" />
          </Field>
          <Field label="Gender" required>
            <Select value={form.gender} onChange={(e) => set("gender", e.target.value as Gender)}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </Select>
          </Field>
          <Field label="Guardian / Parent Name" required error={errors.guardianName}>
            <Input value={form.guardianName} onChange={(e) => set("guardianName", e.target.value)} invalid={!!errors.guardianName} />
          </Field>
          <Field label="Guardian Contact Number" required error={errors.guardianContact}>
            <Input value={form.guardianContact} onChange={(e) => set("guardianContact", e.target.value)} invalid={!!errors.guardianContact} placeholder="e.g. 9876543210" />
          </Field>
          <Field label="Emergency Contact Number" required error={errors.emergencyContact}>
            <Input value={form.emergencyContact} onChange={(e) => set("emergencyContact", e.target.value)} invalid={!!errors.emergencyContact} placeholder="e.g. 9876543210" />
          </Field>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-sm font-bold text-navy mb-4 flex items-center gap-2">
          <span className="h-6 w-1 rounded-full bg-teal" /> Care Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Assigned Nurse">
            <Input value={form.assignedNurse} onChange={(e) => set("assignedNurse", e.target.value)} placeholder="e.g. Nurse Priya" />
          </Field>
          <Field label="Caregiver Name">
            <Input value={form.guardianName} disabled className="bg-bg" />
          </Field>
          <Field label="Risk Category" required>
            <Select value={form.riskLevel} onChange={(e) => set("riskLevel", e.target.value as RiskLevel)}>
              <option value="high">High Risk</option>
              <option value="moderate">Moderate Risk</option>
              <option value="low">Low Risk</option>
            </Select>
          </Field>
          <Field label="Monitoring Status" required>
            <Select value={form.monitoringStatus} onChange={(e) => set("monitoringStatus", e.target.value as MonitoringStatus)}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </Select>
          </Field>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-sm font-bold text-navy mb-4 flex items-center gap-2">
          <span className="h-6 w-1 rounded-full bg-modrisk" /> Additional Information
          <span className="text-[11px] font-normal text-neutral">(optional)</span>
        </h2>
        <div className="grid grid-cols-1 gap-4">
          <Field label="Known Triggers">
            <Input value={form.knownTriggers} onChange={(e) => set("knownTriggers", e.target.value)} placeholder="e.g. Loud noises, crowded spaces" />
          </Field>
          <Field label="Care Notes">
            <Textarea value={form.careNotes} onChange={(e) => set("careNotes", e.target.value)} placeholder="Routine, preferences, observations…" />
          </Field>
          <Field label="Emergency Instructions">
            <Textarea value={form.emergencyInstructions} onChange={(e) => set("emergencyInstructions", e.target.value)} placeholder="Steps to follow during a distress event…" />
          </Field>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pb-4">
        <Button type="button" variant="secondary" onClick={() => router.back()}>Cancel</Button>
        <Button type="submit" loading={saving}>{patientId ? "Save Changes" : "Save Patient"}</Button>
      </div>
    </form>
  );
}
