import { cn } from "@/lib/utils";
import type { AlertSeverity, TelegramStatus } from "@/types/alert";

const severityStyles: Record<AlertSeverity, string> = {
  high: "bg-highrisk/10 text-highrisk",
  moderate: "bg-modrisk/15 text-[#9a7418]",
  low: "bg-lowrisk/10 text-lowrisk",
};

export function SeverityBadge({ severity }: { severity: AlertSeverity }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize", severityStyles[severity])}>
      {severity}
    </span>
  );
}

const tgStyles: Record<TelegramStatus, { label: string; cls: string; dot: string }> = {
  sent: { label: "Sent", cls: "bg-blue/10 text-blue", dot: "bg-blue" },
  failed: { label: "Failed", cls: "bg-highrisk/10 text-highrisk", dot: "bg-highrisk" },
  pending: { label: "Pending", cls: "bg-modrisk/15 text-[#9a7418]", dot: "bg-modrisk" },
};

export function TelegramBadge({ status }: { status: TelegramStatus }) {
  const s = tgStyles[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold", s.cls)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
      {s.label}
    </span>
  );
}
