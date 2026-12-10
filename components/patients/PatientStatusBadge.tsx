import { cn } from "@/lib/utils";
import type { RiskLevel, MonitoringStatus } from "@/types/patient";

const riskStyles: Record<RiskLevel, string> = {
  high: "bg-highrisk/10 text-highrisk",
  moderate: "bg-modrisk/15 text-[#9a7418]",
  low: "bg-lowrisk/10 text-lowrisk",
};

const riskLabels: Record<RiskLevel, string> = {
  high: "High Risk",
  moderate: "Moderate Risk",
  low: "Low Risk",
};

export function RiskBadge({ level }: { level: RiskLevel }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold", riskStyles[level])}>
      {riskLabels[level]}
    </span>
  );
}

export function StatusBadge({ status }: { status: MonitoringStatus }) {
  const active = status === "active";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold",
        active ? "bg-mint text-teal" : "bg-slate-100 text-neutral"
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", active ? "bg-teal" : "bg-neutral")} />
      {active ? "Active" : "Inactive"}
    </span>
  );
}
