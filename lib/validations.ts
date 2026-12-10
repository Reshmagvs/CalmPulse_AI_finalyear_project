import { z } from "zod";
import type { PatientInput } from "@/types/patient";
import { ALERT_TYPES } from "@/types/alert";

const phoneRegex = /^[+\d][\d\s-]{7,14}$/;

export const patientSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine((v) => !isNaN(new Date(v).getTime()), "Invalid date"),
  gender: z.enum(["Male", "Female", "Other"]),
  guardianName: z.string().trim().min(2, "Guardian name is required").max(120),
  guardianContact: z
    .string()
    .trim()
    .regex(phoneRegex, "Enter a valid contact number (8–15 digits)"),
  emergencyContact: z
    .string()
    .trim()
    .regex(phoneRegex, "Enter a valid emergency contact number"),
  assignedNurse: z.string().trim().max(120).optional().or(z.literal("")),
  riskLevel: z.enum(["high", "moderate", "low"]),
  monitoringStatus: z.enum(["active", "inactive"]),
  knownTriggers: z.string().max(500).optional().or(z.literal("")),
  careNotes: z.string().max(1000).optional().or(z.literal("")),
  emergencyInstructions: z.string().max(500).optional().or(z.literal("")),
});

export type PatientFormValues = z.infer<typeof patientSchema>;

export function validatePatient(input: unknown):
  | { success: true; data: PatientInput }
  | { success: false; errors: Record<string, string> } {
  const result = patientSchema.safeParse(input);
  if (!result.success) {
    const errors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return { success: false, errors };
  }
  const d = result.data;
  return {
    success: true,
    data: {
      fullName: d.fullName,
      dateOfBirth: d.dateOfBirth,
      gender: d.gender,
      guardianName: d.guardianName,
      guardianContact: d.guardianContact,
      emergencyContact: d.emergencyContact,
      assignedNurse: d.assignedNurse ?? "",
      riskLevel: d.riskLevel,
      monitoringStatus: d.monitoringStatus,
      knownTriggers: d.knownTriggers || undefined,
      careNotes: d.careNotes || undefined,
      emergencyInstructions: d.emergencyInstructions || undefined,
    },
  };
}

export const alertSchema = z.object({
  patientId: z.string().min(1, "Please select a patient"),
  alertType: z.string().min(1, "Alert type is required"),
  severity: z.enum(["high", "moderate", "low"]),
  description: z.string().max(500).optional().or(z.literal("")),
  detectionSource: z.enum(["manual", "wearable"]),
});

export function isValidAlertType(t: string): boolean {
  return (ALERT_TYPES as readonly string[]).includes(t);
}
