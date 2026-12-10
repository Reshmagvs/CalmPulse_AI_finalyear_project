"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Pencil, Trash2, ArrowUpDown } from "lucide-react";
import type { Patient, RiskLevel, MonitoringStatus } from "@/types/patient";
import { RiskBadge, StatusBadge } from "./PatientStatusBadge";
import { formatDate } from "@/lib/utils";
import { Input, Select } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Modal from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { deletePatient } from "@/lib/patients";

type SortKey = "newest" | "oldest" | "name";

export default function PatientTable({
  patients,
  onChanged,
}: {
  patients: Patient[];
  onChanged: () => void;
}) {
  const [query, setQuery] = useState("");
  const [risk, setRisk] = useState<"all" | RiskLevel>("all");
  const [status, setStatus] = useState<"all" | MonitoringStatus>("all");
  const [sort, setSort] = useState<SortKey>("newest");
  const [deleteTarget, setDeleteTarget] = useState<Patient | null>(null);
  const toast = useToast();

  const filtered = patients
    .filter((p) => {
      const q = query.toLowerCase();
      const matchQ =
        !q ||
        p.fullName.toLowerCase().includes(q) ||
        p.patientId.toLowerCase().includes(q);
      const matchR = risk === "all" || p.riskLevel === risk;
      const matchS = status === "all" || p.monitoringStatus === status;
      return matchQ && matchR && matchS;
    })
    .sort((a, b) => {
      if (sort === "name") return a.fullName.localeCompare(b.fullName);
      const cmp = a.createdAt.localeCompare(b.createdAt);
      return sort === "newest" ? -cmp : cmp;
    });

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deletePatient(deleteTarget.id);
    toast("Patient record deleted.", "success");
    setDeleteTarget(null);
    onChanged();
  };

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 px-5 py-4 border-b border-slate-100">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral" />
          <Input
            className="pl-9"
            placeholder="Search name or patient ID…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Select value={risk} onChange={(e) => setRisk(e.target.value as typeof risk)} className="w-40">
          <option value="all">All Risk Levels</option>
          <option value="high">High Risk</option>
          <option value="moderate">Moderate Risk</option>
          <option value="low">Low Risk</option>
        </Select>
        <Select value={status} onChange={(e) => setStatus(e.target.value as typeof status)} className="w-36">
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </Select>
        <Button variant="secondary" size="sm" onClick={() => setSort(sort === "newest" ? "oldest" : sort === "oldest" ? "name" : "newest")}>
          <ArrowUpDown size={14} />
          {sort === "newest" ? "Newest" : sort === "oldest" ? "Oldest" : "Name"}
        </Button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No patients found"
          message={patients.length === 0 ? "No patients registered yet." : "Try adjusting your search or filters."}
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg/60">
              <tr>
                <th className="th">Patient ID</th>
                <th className="th">Name</th>
                <th className="th">Age</th>
                <th className="th">Gender</th>
                <th className="th">Nurse</th>
                <th className="th">Risk</th>
                <th className="th">Status</th>
                <th className="th">Registered</th>
                <th className="th">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-bg/50 transition">
                  <td className="td font-mono text-xs">{p.patientId}</td>
                  <td className="td">
                    <Link href={`/patients/${p.id}`} className="font-medium text-navy hover:text-blue">
                      {p.fullName}
                    </Link>
                    {p.isDemo && (
                      <span className="ml-2 rounded bg-modrisk/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#9a7418]">
                        DEMO
                      </span>
                    )}
                  </td>
                  <td className="td">{p.age}</td>
                  <td className="td">{p.gender}</td>
                  <td className="td">{p.assignedNurse}</td>
                  <td className="td"><RiskBadge level={p.riskLevel} /></td>
                  <td className="td"><StatusBadge status={p.monitoringStatus} /></td>
                  <td className="td text-neutral text-xs">{formatDate(p.createdAt)}</td>
                  <td className="td">
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/patients/${p.id}`}
                        className="rounded-lg p-1.5 text-neutral hover:text-blue hover:bg-softcyan transition"
                        title="View profile"
                      >
                        <Pencil size={15} className="hidden" />
                        <span className="text-xs font-semibold text-blue">View</span>
                      </Link>
                      <Link
                        href={`/patients/${p.id}?edit=1`}
                        className="rounded-lg p-1.5 text-neutral hover:text-blue hover:bg-softcyan transition"
                        title="Edit"
                      >
                        <Pencil size={15} />
                      </Link>
                      <button
                        onClick={() => setDeleteTarget(p)}
                        className="rounded-lg p-1.5 text-neutral hover:text-highrisk hover:bg-highrisk/10 transition"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Patient">
        <p className="text-sm text-navy">
          Delete <strong>{deleteTarget?.fullName}</strong> ({deleteTarget?.patientId})? This cannot be undone.
        </p>
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="secondary" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="danger" onClick={confirmDelete}>Delete Record</Button>
        </div>
      </Modal>
    </div>
  );
}
