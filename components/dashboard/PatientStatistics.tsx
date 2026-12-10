"use client";

import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import type { RiskLevel } from "@/types/patient";

const COLORS: Record<RiskLevel, string> = {
  high: "#E76B73",
  moderate: "#F2B75B",
  low: "#62BD91",
};

export default function PatientStatistics({
  counts,
}: {
  counts: Record<RiskLevel, number>;
}) {
  const data = [
    { name: "High", value: counts.high, key: "high" as RiskLevel },
    { name: "Moderate", value: counts.moderate, key: "moderate" as RiskLevel },
    { name: "Low", value: counts.low, key: "low" as RiskLevel },
  ];
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-bold text-navy">Patient Statistics</h3>
        <Link href="/patients" className="text-xs font-semibold text-blue hover:underline">
          View all
        </Link>
      </div>
      {total === 0 ? (
        <p className="text-sm text-neutral py-10 text-center">No patient data yet.</p>
      ) : (
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#8291A5" }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#8291A5" }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: "rgba(23,44,77,0.04)" }}
                contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={48}>
                {data.map((d) => (
                  <Cell key={d.key} fill={COLORS[d.key]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
