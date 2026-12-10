"use client";

import Link from "next/link";
import type { Alert } from "@/types/alert";
import { TelegramBadge, SeverityBadge } from "@/components/alerts/AlertStatusBadge";
import { formatDateTime } from "@/lib/utils";
import EmptyState from "@/components/ui/EmptyState";

export default function RecentAlerts({ alerts }: { alerts: Alert[] }) {
  const recent = alerts.slice(0, 6);
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <h3 className="text-sm font-bold text-navy">Recent Distress Alerts</h3>
        <Link href="/alerts/history" className="text-xs font-semibold text-blue hover:underline">
          View all
        </Link>
      </div>
      {recent.length === 0 ? (
        <EmptyState title="No alerts yet" message="Distress alerts you generate will appear here." />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg/60">
              <tr>
                <th className="th">Alert ID</th>
                <th className="th">Patient</th>
                <th className="th">Type</th>
                <th className="th">Severity</th>
                <th className="th">Time</th>
                <th className="th">Telegram</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recent.map((a) => (
                <tr key={a.id} className="hover:bg-bg/50 transition">
                  <td className="td font-mono text-xs">{a.id.slice(-8).toUpperCase()}</td>
                  <td className="td font-medium">{a.patientName}</td>
                  <td className="td text-xs max-w-[180px] truncate">{a.alertType}</td>
                  <td className="td"><SeverityBadge severity={a.severity} /></td>
                  <td className="td text-neutral text-xs">{formatDateTime(a.timestamp)}</td>
                  <td className="td"><TelegramBadge status={a.telegramStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
