"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { ToastProvider } from "@/components/ui/Toast";
import SimulationControls from "@/components/monitoring/SimulationControls";
import LiveSensorCard from "@/components/monitoring/LiveSensorCard";
import StatCard from "@/components/dashboard/StatCard";
import RecentAlerts from "@/components/dashboard/RecentAlerts";
import { getPatients } from "@/lib/patients";
import { getAlerts } from "@/lib/alerts";
import { useSimulation } from "@/lib/useSimulation";
import type { Patient } from "@/types/patient";
import type { Alert } from "@/types/alert";
import { Info, AlertTriangle } from "lucide-react";

function MonitoringInner() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  const {
    isRunning,
    currentScenario,
    latestReading,
    historicalReadings,
    start,
    stop,
    pause,
    resume,
    reset,
    clear,
    changeScenario,
    triggerDistress,
    getScenarioLabel,
    getScenarioDescription
  } = useSimulation();

  useEffect(() => {
    setPatients(getPatients());
    setAlerts(getAlerts());
  }, []);

  const active = patients.filter((p) => p.monitoringStatus === "active").length;

  // Determine color based on scenario
  const getScenarioColor = () => {
    switch (currentScenario) {
      case "calm":
        return "green";
      case "activity":
        return "orange";
      case "distress":
        return "red";
    }
  };

  return (
    <div className="space-y-6">
      {/* Demo Mode Banner */}
      <div className="rounded-xl border border-teal/30 bg-teal/10 px-4 py-3 flex items-start gap-3">
        <Info size={18} className="text-teal shrink-0 mt-0.5" />
        <p className="text-sm text-navy">
          <strong>DEMO MODE — SIMULATED SENSOR DATA</strong> All sensor readings shown below are simulated for demonstration purposes only. Not clinically validated. No physical ESP32 device is connected.
        </p>
      </div>

      {/* Simulation Controls */}
      <SimulationControls
        isRunning={isRunning}
        currentScenario={currentScenario}
        onStart={start}
        onStop={stop}
        onPause={pause}
        onResume={resume}
        onReset={reset}
        onClear={clear}
        onChangeScenario={changeScenario}
        onTriggerDistress={triggerDistress}
        getScenarioLabel={getScenarioLabel}
        getScenarioDescription={getScenarioDescription}
      />

      {/* Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Registered Patients" value={patients.length} subtitle="Under monitoring program" icon="users" color="blue" />
        <StatCard title="Active Monitoring" value={active} subtitle="Monitoring status: active" icon="bell" color="orange" />
        <StatCard title="Simulation Status" value={isRunning ? "Running" : "Stopped"} subtitle={getScenarioLabel(currentScenario)} icon="send" color={getScenarioColor()} />
      </div>

      {/* Live Sensor Readings */}
      {latestReading ? (
        <>
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-navy">Live Sensor Readings</h3>
              {currentScenario === "distress" && (
                <div className="flex items-center gap-2 text-highrisk text-xs font-medium">
                  <AlertTriangle size={14} />
                  DISTRESS EVENT DETECTED
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <LiveSensorCard
                label="Heart Rate"
                value={latestReading.heartRate}
                unit="BPM"
                icon="heart"
                color={latestReading.heartRate > 120 ? "red" : latestReading.heartRate > 90 ? "orange" : "green"}
                lastUpdate={latestReading.timestamp}
              />
              <LiveSensorCard
                label="SpO2"
                value={latestReading.spo2}
                unit="%"
                icon="spo2"
                color={latestReading.spo2 < 95 ? "red" : latestReading.spo2 < 97 ? "orange" : "green"}
                lastUpdate={latestReading.timestamp}
              />
              <LiveSensorCard
                label="Movement Intensity"
                value={latestReading.movementIntensity}
                unit="%"
                icon="movement"
                color={latestReading.movementIntensity > 60 ? "red" : latestReading.movementIntensity > 30 ? "orange" : "green"}
                lastUpdate={latestReading.timestamp}
              />
              <LiveSensorCard
                label="Activity"
                value={latestReading.activityClassification}
                unit=""
                icon="activity"
                color={currentScenario === "distress" ? "red" : currentScenario === "activity" ? "orange" : "green"}
                lastUpdate={latestReading.timestamp}
              />
            </div>
          </div>

          {/* Detailed Sensor Data */}
          <div>
            <h3 className="text-sm font-bold text-navy mb-3">Accelerometer & Gyroscope</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <LiveSensorCard
                label="Accel X"
                value={latestReading.accelX}
                unit="m/s²"
                icon="movement"
                color="blue"
                lastUpdate={latestReading.timestamp}
              />
              <LiveSensorCard
                label="Accel Y"
                value={latestReading.accelY}
                unit="m/s²"
                icon="movement"
                color="blue"
                lastUpdate={latestReading.timestamp}
              />
              <LiveSensorCard
                label="Accel Z"
                value={latestReading.accelZ}
                unit="m/s²"
                icon="movement"
                color="blue"
                lastUpdate={latestReading.timestamp}
              />
              <LiveSensorCard
                label="Gyro X"
                value={latestReading.gyroX}
                unit="°/s"
                icon="activity"
                color="blue"
                lastUpdate={latestReading.timestamp}
              />
              <LiveSensorCard
                label="Gyro Y"
                value={latestReading.gyroY}
                unit="°/s"
                icon="activity"
                color="blue"
                lastUpdate={latestReading.timestamp}
              />
              <LiveSensorCard
                label="Gyro Z"
                value={latestReading.gyroZ}
                unit="°/s"
                icon="activity"
                color="blue"
                lastUpdate={latestReading.timestamp}
              />
            </div>
          </div>
        </>
      ) : (
        <div className="card p-10 text-center">
          <h3 className="text-base font-bold text-navy">No Sensor Data</h3>
          <p className="text-sm text-neutral mt-2">
            Start the simulation to view live sensor readings.
          </p>
        </div>
      )}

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
