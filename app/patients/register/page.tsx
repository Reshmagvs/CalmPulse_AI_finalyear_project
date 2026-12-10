"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { ToastProvider } from "@/components/ui/Toast";
import PatientForm from "@/components/patients/PatientForm";

function RegisterInner() {
  return (
    <div className="max-w-4xl space-y-4">
      <div>
        <p className="text-sm text-neutral">Demonstration environment — records are stored in this browser only. Do not enter real patient-identifiable information.</p>
      </div>
      <PatientForm />
    </div>
  );
}

export default function RegisterPage() {
  return (
    <ToastProvider>
      <DashboardLayout>
        <RegisterInner />
      </DashboardLayout>
    </ToastProvider>
  );
}
