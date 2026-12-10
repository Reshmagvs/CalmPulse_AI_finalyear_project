import { HeartPulse, Droplets, Activity } from "lucide-react";

export default function SensorCard({
  icon,
  label,
  value,
  unit,
}: {
  icon: "heart" | "spo2" | "movement";
  label: string;
  value: string;
  unit?: string;
}) {
  const Icon = icon === "heart" ? HeartPulse : icon === "spo2" ? Droplets : Activity;
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl bg-softcyan text-blue flex items-center justify-center">
          <Icon size={20} />
        </div>
        <div>
          <p className="text-xs text-neutral">{label}</p>
          <p className="text-xl font-bold text-navy">
            {value}
            {unit && <span className="text-sm font-medium text-neutral ml-1">{unit}</span>}
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-modrisk" />
        <p className="text-[11px] text-neutral">Awaiting hardware connection</p>
      </div>
    </div>
  );
}
