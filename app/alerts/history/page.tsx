"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { ToastProvider } from "@/components/ui/Toast";
import AlertHistoryTable from "@/components/alerts/AlertHistoryTable";
import { getAlerts } from "@/lib/alerts";
import type { Alert } from "@/types/alert";

function HistoryInner() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    setAlerts(getAlerts());
  }, []);

  return (
    <div className="space-y-4">
      <AlertHistoryTable alerts={alerts} />
    </div>
  );
}

export default function AlertHistoryPage() {
  return (
    <ToastProvider>
      <DashboardLayout>
        <HistoryInner />
      </DashboardLayout>
    </ToastProvider>
  );
}
