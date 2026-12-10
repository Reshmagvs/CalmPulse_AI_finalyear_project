"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { ToastProvider } from "@/components/ui/Toast";
import PatientTable from "@/components/patients/PatientTable";
import Button from "@/components/ui/Button";
import { getPatients } from "@/lib/patients";
import type { Patient } from "@/types/patient";
import { UserPlus } from "lucide-react";

function PatientsInner() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loaded, setLoaded] = useState(false);

  const refresh = () => {
    setPatients(getPatients());
    setLoaded(true);
  };

  useEffect(() => {
    refresh();
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-neutral">Manage and view registered individuals under caregiver monitoring.</p>
          <p className="text-xs text-neutral mt-1">Demonstration environment — do not enter real patient-identifiable data.</p>
        </div>
        <Link href="/patients/register">
          <Button><UserPlus size={16} /> Register Patient</Button>
        </Link>
      </div>
      {loaded && <PatientTable patients={patients} onChanged={refresh} />}
    </div>
  );
}

export default function PatientsPage() {
  return (
    <ToastProvider>
      <DashboardLayout>
        <PatientsInner />
      </DashboardLayout>
    </ToastProvider>
  );
}
