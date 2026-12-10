"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { ToastProvider } from "@/components/ui/Toast";
import SensorCard from "@/components/monitoring/SensorCard";
import WearableStatus from "@/components/monitoring/WearableStatus";
import StatCard from "@/components/dashboard/StatCard";
import RecentAlerts from "@/components/dashboard/RecentAlerts";
import { getPatients } from "@/lib/patients";
import { getAlerts } from "@/lib/alerts";
import type { Patient } from "@/types/patient";
import type { Alert } from "@/types/alert";
import { Info } from "lucide-react";

function MonitoringInner() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    setPatients(getPatients());
    setAlerts(getAlerts());
  }, []);

  const active = patients.filter((p) => p.monitoringStatus === "active").length;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-modrisk/30 bg-modrisk/10 px-4 py-3 flex items-start gap-3">
        <Info size={18} className="text-[#9a7418] shrink-0 mt-0.5" />
        <p className="text-sm text-navy">
          <strong>Wearable hardware integration is pending.</strong> Connect the ESP32-based monitoring device in a future development phase. No live sensor data is shown — all readings are placeholders.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Registered Patients" value={patients.length} subtitle="Under monitoring program" icon="users" color="blue" />
        <StatCard title="Active Monitoring" value={active} subtitle="Monitoring status: active" icon="bell" color="orange" />
        <StatCard title="Wearable Connection" value="0" subtitle="Devices paired: none" icon="send" color="green" />
      </div>

      <WearableStatus />

      <div>
        <h3 className="text-sm font-bold text-navy mb-3">Sensor Channels</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <SensorCard icon="heart" label="Heart Rate" value="--" unit="BPM" />
          <SensorCard icon="spo2" label="SpO2" value="--" unit="%" />
          <SensorCard icon="movement" label="Movement" value="Not Connected" />
        </div>
      </div>

      <RecentAlerts alerts={alerts} />
    </div>
  );
}

export default function MonitoringPage() {
  return (
    <ToastProvider>
      <DashboardLayout>
        <MonitoringInner />
      </DashboardLayout>
    </ToastProvider>
  );
}
