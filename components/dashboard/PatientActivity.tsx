"use client";

import Link from "next/link";
import type { Patient } from "@/types/patient";
import { RiskBadge } from "@/components/patients/PatientStatusBadge";
import { formatDate } from "@/lib/utils";
import EmptyState from "@/components/ui/EmptyState";
import Button from "@/components/ui/Button";

export default function PatientActivity({ patients }: { patients: Patient[] }) {
  const recent = [...patients]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 6);

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <h3 className="text-sm font-bold text-navy">Recent Patient Activity</h3>
        <Link href="/patients" className="text-xs font-semibold text-blue hover:underline">
          View all
        </Link>
      </div>
      {recent.length === 0 ? (
        <EmptyState
          title="No patients yet"
          message="Register your first patient or load demo data to see activity here."
          action={
            <Link href="/patients/register">
              <Button size="sm">Register Patient</Button>
            </Link>
          }
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg/60">
              <tr>
                <th className="th">Patient ID</th>
                <th className="th">Name</th>
                <th className="th">Age</th>
                <th className="th">Risk</th>
                <th className="th">Last Updated</th>
                <th className="th">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recent.map((p) => (
                <tr key={p.id} className="hover:bg-bg/50 transition">
                  <td className="td font-mono text-xs">{p.patientId}</td>
                  <td className="td font-medium">{p.fullName}</td>
                  <td className="td">{p.age}</td>
                  <td className="td"><RiskBadge level={p.riskLevel} /></td>
                  <td className="td text-neutral text-xs">{formatDate(p.updatedAt)}</td>
                  <td className="td">
                    <Link href={`/patients/${p.id}`} className="text-xs font-semibold text-blue hover:underline">
                      View Profile
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
