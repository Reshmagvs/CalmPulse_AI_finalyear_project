"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Activity,
  BellRing,
  History,
  Settings,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/patients", label: "Patients", icon: Users },
  { href: "/patients/register", label: "Patient Registration", icon: UserPlus },
  { href: "/monitoring", label: "Monitoring", icon: Activity },
  { href: "/alerts", label: "Distress Alerts", icon: BellRing },
  { href: "/alerts/history", label: "Alert History", icon: History },
  { href: "/settings", label: "Settings", icon: Settings },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: Props) {
  const pathname = usePathname();

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 pt-6 pb-5">
        <img src="/logo.svg" alt="CalmPulse AI logo" className="h-10 w-10 rounded-xl" />
        <div>
          <p className="text-[15px] font-bold text-navy leading-tight">CalmPulse AI</p>
          <p className="text-[11px] text-neutral">Caregiver Monitoring System</p>
        </div>
        <button
          onClick={onClose}
          className="ml-auto lg:hidden text-neutral hover:text-navy"
          aria-label="Close navigation"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 overflow-y-auto">
        {NAV.map((item) => {
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                active
                  ? "bg-softcyan text-blue"
                  : "text-neutral hover:bg-slate-100 hover:text-navy"
              )}
            >
              <Icon size={18} className={active ? "text-blue" : "text-neutral"} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mx-3 mb-4 rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
        <StatusRow label="System Status" value="Online" dot="bg-lowrisk" />
        <StatusRow label="Notification Service" value="Telegram" dot="bg-blue" />
        <StatusRow label="Wearable Connection" value="Not Connected" dot="bg-neutral" />
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-slate-200 bg-white z-30">
        {content}
      </aside>
      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-navy/40" onClick={onClose} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-white shadow-xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}

function StatusRow({ label, value, dot }: { label: string; value: string; dot: string }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-neutral">{label}</span>
      <span className="flex items-center gap-1.5 font-semibold text-navy">
        <span className={cn("h-1.5 w-1.5 rounded-full", dot)} />
        {value}
      </span>
    </div>
  );
}
