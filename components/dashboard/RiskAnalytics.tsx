"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { RiskLevel } from "@/types/patient";

const COLORS: Record<RiskLevel, string> = {
  high: "#E76B73",
  moderate: "#F2B75B",
  low: "#62BD91",
};

const LABELS: Record<RiskLevel, string> = {
  high: "High Risk",
  moderate: "Moderate Risk",
  low: "Low Risk",
};

export default function RiskAnalytics({
  counts,
}: {
  counts: Record<RiskLevel, number>;
}) {
  const total = counts.high + counts.moderate + counts.low;
  const data = (Object.keys(counts) as RiskLevel[]).map((k) => ({
    name: LABELS[k],
    value: counts[k],
    key: k,
  }));

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-bold text-navy">Patient Risk Analytics</h3>
        <span className="text-[11px] text-neutral">{total} patients</span>
      </div>
      {total === 0 ? (
        <p className="text-sm text-neutral py-10 text-center">No patient data yet.</p>
      ) : (
        <div className="flex items-center gap-4">
          <div className="h-44 w-44 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  innerRadius={48}
                  outerRadius={70}
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {data.map((d) => (
                    <Cell key={d.key} fill={COLORS[d.key]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v: number, name: string) => [`${v} patients`, name]}
                  contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 flex-1">
            {data.map((d) => (
              <div key={d.key} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-navy">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[d.key] }} />
                  {d.name}
                </span>
                <span className="font-semibold text-navy">{d.value}</span>
              </div>
            ))}
            <p className="text-[10px] text-neutral pt-1">
              Manual demonstration classifications — not clinical predictions.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
