import { Watch } from "lucide-react";

export default function WearableStatus() {
  return (
    <div className="card p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <div className="h-12 w-12 rounded-xl bg-slate-100 text-neutral flex items-center justify-center shrink-0">
        <Watch size={22} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold text-navy">Wearable Device: Not Connected</p>
        <p className="text-xs text-neutral mt-0.5">
          ESP32 + MAX30102 + MPU6050 integration is planned for a future development phase.
          Sensor readings will appear here once the device is paired.
        </p>
      </div>
      <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-neutral whitespace-nowrap">
        Future Integration
      </span>
    </div>
  );
}
