"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { ToastProvider, useToast } from "@/components/ui/Toast";
import PatientProfile from "@/components/patients/PatientProfile";
import PatientForm from "@/components/patients/PatientForm";
import { getPatientById } from "@/lib/patients";
import { getAlerts } from "@/lib/alerts";
import type { Patient } from "@/types/patient";
import type { Alert } from "@/types/alert";
import EmptyState from "@/components/ui/EmptyState";
import Link from "next/link";
import Button from "@/components/ui/Button";

function ProfileInner() {
  const params = useParams();
  const search = useSearchParams();
  const id = String(params.id);
  const editing = search.get("edit") === "1";
  const [patient, setPatient] = useState<Patient | null | undefined>(undefined);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const toast = useToast();

  const refresh = () => {
    setPatient(getPatientById(id) ?? null);
    setAlerts(getAlerts());
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (patient === undefined) return <p className="text-sm text-neutral">Loading…</p>;
  if (patient === null)
    return (
      <EmptyState
        title="Patient not found"
        message="This patient record may have been deleted."
        action={<Link href="/patients"><Button size="sm">Back to Directory</Button></Link>}
      />
    );

  if (editing)
    return (
      <div className="max-w-4xl">
        <PatientForm initial={patient} patientId={patient.id} />
      </div>
    );

  return <PatientProfile patient={patient} alerts={alerts} onChanged={() => { refresh(); toast("Alerts refreshed.", "info"); }} />;
}

export default function PatientProfilePage() {
  return (
    <ToastProvider>
      <DashboardLayout>
        <Suspense fallback={<p className="text-sm text-neutral">Loading…</p>}>
          <ProfileInner />
        </Suspense>
      </DashboardLayout>
    </ToastProvider>
  );
}
