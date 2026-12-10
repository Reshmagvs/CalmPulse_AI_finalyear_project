import type { Patient, PatientInput, RiskLevel } from "@/types/patient";
import { readJSON, writeJSON, STORAGE_KEYS } from "./storage";
import { calculateAge, generateId } from "./utils";

export function getPatients(): Patient[] {
  return readJSON<Patient[]>(STORAGE_KEYS.patients, []);
}

export function savePatients(patients: Patient[]): void {
  writeJSON(STORAGE_KEYS.patients, patients);
}

export function getPatientById(id: string): Patient | undefined {
  return getPatients().find((p) => p.id === id || p.patientId === id);
}

export function nextPatientCode(patients: Patient[]): string {
  let max = 0;
  for (const p of patients) {
    const m = p.patientId.match(/^CP-(\d+)$/);
    if (m) max = Math.max(max, parseInt(m[1], 10));
  }
  return `CP-${String(max + 1).padStart(3, "0")}`;
}

export function createPatient(input: PatientInput): Patient {
  const patients = getPatients();
  const patient: Patient = {
    id: generateId("pat"),
    patientId: nextPatientCode(patients),
    fullName: input.fullName.trim(),
    dateOfBirth: input.dateOfBirth,
    age: calculateAge(input.dateOfBirth),
    gender: input.gender,
    guardianName: input.guardianName.trim(),
    guardianContact: input.guardianContact.trim(),
    emergencyContact: input.emergencyContact.trim(),
    assignedNurse: input.assignedNurse.trim() || "Unassigned",
    riskLevel: input.riskLevel,
    monitoringStatus: input.monitoringStatus,
    knownTriggers: input.knownTriggers?.trim() || undefined,
    careNotes: input.careNotes?.trim() || undefined,
    emergencyInstructions: input.emergencyInstructions?.trim() || undefined,
    isDemo: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  savePatients([...patients, patient]);
  return patient;
}

export function updatePatient(id: string, input: PatientInput): Patient | null {
  const patients = getPatients();
  const idx = patients.findIndex((p) => p.id === id || p.patientId === id);
  if (idx === -1) return null;
  const existing = patients[idx];
  const updated: Patient = {
    ...existing,
    fullName: input.fullName.trim(),
    dateOfBirth: input.dateOfBirth,
    age: calculateAge(input.dateOfBirth),
    gender: input.gender,
    guardianName: input.guardianName.trim(),
    guardianContact: input.guardianContact.trim(),
    emergencyContact: input.emergencyContact.trim(),
    assignedNurse: input.assignedNurse.trim() || "Unassigned",
    riskLevel: input.riskLevel,
    monitoringStatus: input.monitoringStatus,
    knownTriggers: input.knownTriggers?.trim() || undefined,
    careNotes: input.careNotes?.trim() || undefined,
    emergencyInstructions: input.emergencyInstructions?.trim() || undefined,
    updatedAt: new Date().toISOString(),
  };
  patients[idx] = updated;
  savePatients(patients);
  return updated;
}

export function deletePatient(id: string): boolean {
  const patients = getPatients();
  const next = patients.filter((p) => p.id !== id && p.patientId !== id);
  if (next.length === patients.length) return false;
  savePatients(next);
  return true;
}

export function loadDemoPatients(): Patient[] {
  const now = new Date().toISOString();
  const demo: Patient[] = [
    {
      id: generateId("pat"),
      patientId: "CP-101",
      fullName: "Demo Patient â€” Aarav (Fictional)",
      dateOfBirth: "2016-04-12",
      age: calculateAge("2016-04-12"),
      gender: "Male",
      guardianName: "Demo Guardian",
      guardianContact: "9000000001",
      emergencyContact: "9000000002",
      assignedNurse: "Nurse Demo",
      riskLevel: "high",
      monitoringStatus: "active",
      knownTriggers: "Loud noises, crowded spaces (demo data)",
      careNotes: "Fictional demonstration record. Not a real patient.",
      emergencyInstructions: "Move to a quiet room and contact guardian.",
      isDemo: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId("pat"),
      patientId: "CP-102",
      fullName: "Demo Patient â€” Meera (Fictional)",
      dateOfBirth: "2018-09-03",
      age: calculateAge("2018-09-03"),
      gender: "Female",
      guardianName: "Demo Guardian",
      guardianContact: "9000000003",
      emergencyContact: "9000000004",
      assignedNurse: "Nurse Demo",
      riskLevel: "moderate",
      monitoringStatus: "active",
      knownTriggers: "Changes in routine (demo data)",
      careNotes: "Fictional demonstration record. Not a real patient.",
      emergencyInstructions: "Reassure and maintain routine.",
      isDemo: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: generateId("pat"),
      patientId: "CP-103",
      fullName: "Demo Patient â€” Kabir (Fictional)",
      dateOfBirth: "2019-01-25",
      age: calculateAge("2019-01-25"),
      gender: "Male",
      guardianName: "Demo Guardian",
      guardianContact: "9000000005",
      emergencyContact: "9000000006",
      assignedNurse: "Nurse Demo",
      riskLevel: "low",
      monitoringStatus: "inactive",
      knownTriggers: "None recorded (demo data)",
      careNotes: "Fictional demonstration record. Not a real patient.",
      emergencyInstructions: "Standard care protocol.",
      isDemo: true,
      createdAt: now,
      updatedAt: now,
    },
  ];
  const existing = getPatients().filter((p) => !p.isDemo);
  savePatients([...existing, ...demo]);
  return demo;
}

export function clearDemoPatients(): void {
  savePatients(getPatients().filter((p) => !p.isDemo));
}

export function riskCounts(patients: Patient[]): Record<RiskLevel, number> {
  const counts: Record<RiskLevel, number> = { high: 0, moderate: 0, low: 0 };
  for (const p of patients) counts[p.riskLevel]++;
  return counts;
}
