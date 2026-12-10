"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { ToastProvider } from "@/components/ui/Toast";
import StatCard from "@/components/dashboard/StatCard";
import RiskAnalytics from "@/components/dashboard/RiskAnalytics";
import PatientStatistics from "@/components/dashboard/PatientStatistics";
import PatientActivity from "@/components/dashboard/PatientActivity";
import RecentAlerts from "@/components/dashboard/RecentAlerts";
import Button from "@/components/ui/Button";
import { getPatients, riskCounts, loadDemoPatients, clearDemoPatients } from "@/lib/patients";
import { getAlerts } from "@/lib/alerts";
import { greeting, todayString } from "@/lib/utils";
import type { Patient } from "@/types/patient";
import type { Alert } from "@/types/alert";
import { useToast } from "@/components/ui/Toast";
import { Database, Trash2 } from "lucide-react";

function DashboardInner() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [clientDate, setClientDate] = useState("");
  const toast = useToast();

  const refresh = () => {
    setPatients(getPatients());
    setAlerts(getAlerts());
    setLoaded(true);
  };

  useEffect(() => {
    refresh();
    setClientDate(new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
  }, []);

  const counts = riskCounts(patients);
  const highRisk = counts.high;
  const todayAlerts = alerts.filter((a) => new Date(a.timestamp).toDateString() === todayString());
  const sentCount = alerts.filter((a) => a.telegramStatus === "sent").length;
  const failedCount = alerts.filter((a) => a.telegramStatus === "failed").length;
  const hasDemo = patients.some((p) => p.isDemo);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-navy">{greeting()}, Nurse</h2>
          <p className="text-sm text-neutral mt-0.5">
            Welcome to your CalmPulse AI monitoring dashboard. · {clientDate}
          </p>
        </div>
        <div className="flex gap-2">
          {!hasDemo ? (
            <Button variant="secondary" size="sm" onClick={() => { loadDemoPatients(); refresh(); toast("Demo data loaded — fictional records only.", "info"); }}>
              <Database size={15} /> Load Demo Data
            </Button>
          ) : (
            <Button variant="secondary" size="sm" onClick={() => { clearDemoPatients(); refresh(); toast("Demo data cleared.", "info"); }}>
              <Trash2 size={15} /> Clear Demo Data
            </Button>
          )}
        </div>
      </div>

      {!loaded ? (
        <p className="text-sm text-neutral">Loading…</p>
      ) : patients.length === 0 && alerts.length === 0 ? (
        <div className="card p-10 text-center">
          <h3 className="text-base font-bold text-navy">Welcome to CalmPulse AI</h3>
          <p className="text-sm text-neutral mt-2 max-w-md mx-auto">
            This is a demonstration environment. Register a patient manually or load fictional demo data to explore the dashboard.
          </p>
          <p className="text-xs text-neutral mt-1">Do not enter real patient-identifiable information — data is stored in this browser only.</p>
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Patients" value={patients.length} subtitle="Active patient records" icon="users" color="blue" />
        <StatCard title="High Risk Patients" value={highRisk} subtitle="Currently classified high risk" icon="alert" color="red" />
        <StatCard title="Distress Alerts" value={alerts.length} subtitle={`${todayAlerts.length} today`} icon="bell" color="orange" />
        <StatCard title="Telegram Notifications" value={sentCount} subtitle={`${failedCount} failed`} icon="send" color="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RiskAnalytics counts={counts} />
        <PatientStatistics counts={counts} />
      </div>

      <div className="grid grid-cols-1 gap-6">
        <PatientActivity patients={patients} />
        <RecentAlerts alerts={alerts} />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ToastProvider>
      <DashboardLayout>
        <DashboardInner />
      </DashboardLayout>
    </ToastProvider>
  );
}
