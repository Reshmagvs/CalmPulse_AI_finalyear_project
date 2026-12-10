"use client";

import { useMemo, useState } from "react";
import type { Alert } from "@/types/alert";
import { TelegramBadge, SeverityBadge } from "./AlertStatusBadge";
import { formatDateTime } from "@/lib/utils";
import { Input, Select } from "@/components/ui/Input";
import EmptyState from "@/components/ui/EmptyState";
import { Search } from "lucide-react";

type Filter = "all" | "sent" | "failed" | "high" | "moderate" | "low";

export default function AlertHistoryTable({ alerts }: { alerts: Alert[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    return alerts.filter((a) => {
      const q = query.toLowerCase();
      const matchQ =
        !q ||
        a.patientName.toLowerCase().includes(q) ||
        a.patientId.toLowerCase().includes(q) ||
        a.alertType.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q);
      const matchF =
        filter === "all" ||
        (filter === "sent" && a.telegramStatus === "sent") ||
        (filter === "failed" && a.telegramStatus === "failed") ||
        (filter === "high" && a.severity === "high") ||
        (filter === "moderate" && a.severity === "moderate") ||
        (filter === "low" && a.severity === "low");
      return matchQ && matchF;
    });
  }, [alerts, query, filter]);

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 px-5 py-4 border-b border-slate-100">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral" />
          <Input className="pl-9" placeholder="Search alerts…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <Select value={filter} onChange={(e) => setFilter(e.target.value as Filter)} className="w-48">
          <option value="all">All Alerts</option>
          <option value="sent">Successfully Sent</option>
          <option value="failed">Failed</option>
          <option value="high">High Severity</option>
          <option value="moderate">Moderate Severity</option>
          <option value="low">Low Severity</option>
        </Select>
      </div>
      {filtered.length === 0 ? (
        <EmptyState title="No alerts found" message="Generate a distress alert or adjust your filters." />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg/60">
              <tr>
                <th className="th">Alert ID</th>
                <th className="th">Patient ID</th>
                <th className="th">Patient Name</th>
                <th className="th">Type</th>
                <th className="th">Severity</th>
                <th className="th">Source</th>
                <th className="th">Date & Time</th>
                <th className="th">Telegram</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((a) => (
                <tr key={a.id} className="hover:bg-bg/50 transition">
                  <td className="td font-mono text-xs">{a.id.slice(-8).toUpperCase()}</td>
                  <td className="td font-mono text-xs">{a.patientId}</td>
                  <td className="td font-medium">{a.patientName}</td>
                  <td className="td text-xs max-w-[180px] truncate" title={a.alertType}>{a.alertType}</td>
                  <td className="td"><SeverityBadge severity={a.severity} /></td>
                  <td className="td text-xs text-neutral">{a.detectionSource === "manual" ? "Manual" : "Wearable"}</td>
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
