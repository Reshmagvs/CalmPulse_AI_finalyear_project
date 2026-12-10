"use client";

import { usePathname } from "next/navigation";
import { Menu, Search, Bell, UserRound } from "lucide-react";

const TITLES: Record<string, { title: string; crumb: string }> = {
  "/dashboard": { title: "Dashboard", crumb: "Overview" },
  "/patients": { title: "Patient Directory", crumb: "Patients" },
  "/patients/register": { title: "Register New Patient", crumb: "Patients / Registration" },
  "/monitoring": { title: "Monitoring", crumb: "Care" },
  "/alerts": { title: "Distress Alert Management", crumb: "Alerts" },
  "/alerts/history": { title: "Alert History", crumb: "Alerts / History" },
  "/settings": { title: "Settings", crumb: "System" },
};

export default function Header({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();
  const meta =
    TITLES[pathname] ??
    (pathname.startsWith("/patients/")
      ? { title: "Patient Profile", crumb: "Patients / Profile" }
      : { title: "CalmPulse AI", crumb: "Home" });

  const dateStr = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white/90 backdrop-blur px-4 sm:px-6 py-3.5">
      <button onClick={onMenu} className="lg:hidden text-navy" aria-label="Open navigation">
        <Menu size={22} />
      </button>
      <div className="min-w-0">
        <h1 className="text-base sm:text-lg font-bold text-navy truncate">{meta.title}</h1>
        <p className="text-[11px] text-neutral truncate">{meta.crumb}</p>
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-4">
        <div className="hidden md:flex items-center gap-2 rounded-xl border border-slate-200 bg-bg px-3 py-2 w-56">
          <Search size={15} className="text-neutral" />
          <input
            placeholder="Search patients, alerts…"
            className="bg-transparent text-sm outline-none w-full placeholder:text-neutral/60"
          />
        </div>
        <span className="hidden xl:block text-xs text-neutral whitespace-nowrap">{dateStr}</span>
        <button className="relative rounded-xl border border-slate-200 p-2 text-neutral hover:text-navy hover:bg-slate-50" aria-label="Notifications">
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-highrisk" />
        </button>
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-full bg-softcyan flex items-center justify-center text-blue">
            <UserRound size={18} />
          </div>
          <div className="hidden sm:block leading-tight">
            <p className="text-sm font-semibold text-navy">Nurse Demo</p>
            <p className="text-[11px] text-neutral">Registered Nurse</p>
          </div>
        </div>
      </div>
    </header>
  );
}
