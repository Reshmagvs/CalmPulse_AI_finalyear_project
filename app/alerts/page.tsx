"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { ToastProvider } from "@/components/ui/Toast";
import AlertForm from "@/components/alerts/AlertForm";
import AlertHistoryTable from "@/components/alerts/AlertHistoryTable";
import { getPatients } from "@/lib/patients";
import { getAlerts } from "@/lib/alerts";
import type { Patient } from "@/types/patient";
import type { Alert } from "@/types/alert";

function AlertsInner() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  const refresh = () => {
    setPatients(getPatients());
    setAlerts(getAlerts());
  };

  useEffect(() => {
    refresh();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-neutral">Generate caregiver notifications and review distress events.</p>
        <p className="text-xs text-neutral mt-1">Demonstration endpoint — Telegram delivery requires server-side credentials.</p>
      </div>
      <AlertForm patients={patients} onSent={refresh} />
      <div>
        <h3 className="text-sm font-bold text-navy mb-3">Recent Alert Events</h3>
        <AlertHistoryTable alerts={alerts.slice(0, 10)} />
      </div>
    </div>
  );
}

export default function AlertsPage() {
  return (
    <ToastProvider>
      <DashboardLayout>
        <AlertsInner />
      </DashboardLayout>
    </ToastProvider>
  );
}
