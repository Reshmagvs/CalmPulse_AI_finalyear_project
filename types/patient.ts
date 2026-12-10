export type RiskLevel = "high" | "moderate" | "low";
export type MonitoringStatus = "active" | "inactive";
export type Gender = "Male" | "Female" | "Other";

export interface Patient {
  id: string;
  patientId: string;
  fullName: string;
  dateOfBirth: string;
  age: number;
  gender: Gender;
  guardianName: string;
  guardianContact: string;
  emergencyContact: string;
  assignedNurse: string;
  riskLevel: RiskLevel;
  monitoringStatus: MonitoringStatus;
  knownTriggers?: string;
  careNotes?: string;
  emergencyInstructions?: string;
  isDemo?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PatientInput {
  fullName: string;
  dateOfBirth: string;
  gender: Gender;
  guardianName: string;
  guardianContact: string;
  emergencyContact: string;
  assignedNurse: string;
  riskLevel: RiskLevel;
  monitoringStatus: MonitoringStatus;
  knownTriggers?: string;
  careNotes?: string;
  emergencyInstructions?: string;
}
