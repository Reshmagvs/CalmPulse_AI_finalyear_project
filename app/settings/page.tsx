"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { ToastProvider, useToast } from "@/components/ui/Toast";
import Button from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Input";
import { readJSON, writeJSON, STORAGE_KEYS } from "@/lib/storage";
import { CheckCircle2, XCircle, Send, Info } from "lucide-react";

interface TgStatus {
  configured: boolean;
  botTokenSet: boolean;
  chatIdSet: boolean;
}

function SettingsInner() {
  const toast = useToast();
  const [nurseName, setNurseName] = useState("Nurse Demo");
  const [role, setRole] = useState("Registered Nurse");
  const [contact, setContact] = useState("");
  const [tg, setTg] = useState<TgStatus | null>(null);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  useEffect(() => {
    const s = readJSON<{ nurseName?: string; role?: string; contact?: string }>(STORAGE_KEYS.settings, {});
    if (s.nurseName) setNurseName(s.nurseName);
    if (s.role) setRole(s.role);
    if (s.contact) setContact(s.contact);
    fetch("/api/telegram-status")
      .then((r) => r.json())
      .then(setTg)
      .catch(() => setTg({ configured: false, botTokenSet: false, chatIdSet: false }));
  }, []);

  const saveProfile = () => {
    writeJSON(STORAGE_KEYS.settings, { nurseName, role, contact });
    toast("Nurse profile saved locally.", "success");
  };

  const sendTest = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch("/api/test-telegram", { method: "POST" });
      const data = await res.json();
      if (data.ok) {
        setTestResult("Test notification delivered successfully.");
        toast("Test notification sent via Telegram.", "success");
      } else {
        setTestResult(`Failed: ${data.error ?? "unknown error"}`);
        toast("Test notification failed.", "error");
      }
    } catch {
      setTestResult("Failed: network error");
      toast("Test notification failed.", "error");
    }
    setTesting(false);
  };

  const StatusPill = ({ ok, label }: { ok: boolean; label: string }) => (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${ok ? "bg-mint text-teal" : "bg-highrisk/10 text-highrisk"}`}>
      {ok ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
      {label}
    </span>
  );

  return (
    <div className="max-w-3xl space-y-6">
      <div className="card p-6">
        <h2 className="text-sm font-bold text-navy mb-4 flex items-center gap-2">
          <span className="h-6 w-1 rounded-full bg-blue" /> Nurse Profile
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Field label="Nurse Name">
            <Input value={nurseName} onChange={(e) => setNurseName(e.target.value)} />
          </Field>
          <Field label="Role">
            <Input value={role} onChange={(e) => setRole(e.target.value)} />
          </Field>
          <Field label="Contact Information">
            <Input value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Phone or email" />
          </Field>
        </div>
        <div className="mt-4">
          <Button size="sm" onClick={saveProfile}>Save Profile</Button>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-sm font-bold text-navy mb-1 flex items-center gap-2">
          <span className="h-6 w-1 rounded-full bg-teal" /> Telegram Integration
        </h2>
        <p className="text-xs text-neutral mb-4">
          Credentials are configured server-side via environment variables and are never exposed to the browser.
        </p>
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3">
            <span className="text-sm text-navy">Bot Configuration</span>
            <StatusPill ok={!!tg?.botTokenSet} label={tg?.botTokenSet ? "Configured" : "Missing"} />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3">
            <span className="text-sm text-navy">Nurse Chat ID</span>
            <StatusPill ok={!!tg?.chatIdSet} label={tg?.chatIdSet ? "Configured" : "Missing"} />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3">
            <span className="text-sm text-navy">Integration Status</span>
            <StatusPill ok={!!tg?.configured} label={tg?.configured ? "Configured" : "Not Configured"} />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button variant="success" size="sm" onClick={sendTest} loading={testing} disabled={!tg?.configured}>
            <Send size={14} /> Send Test Notification
          </Button>
          {testResult && <p className="text-xs text-neutral">{testResult}</p>}
        </div>
        <div className="mt-4 rounded-xl bg-softcyan/60 border border-blue/20 p-4 flex gap-3">
          <Info size={16} className="text-blue shrink-0 mt-0.5" />
          <div className="text-xs text-navy space-y-1">
            <p><strong>Setup:</strong> create a bot via @BotFather, copy the token into <code className="bg-white px-1 rounded">.env.local</code> as <code className="bg-white px-1 rounded">TELEGRAM_BOT_TOKEN</code>, and set <code className="bg-white px-1 rounded">TELEGRAM_CHAT_ID</code> to the nurse&apos;s chat ID.</p>
            <p>The nurse must open the bot in Telegram and press <strong>START</strong> before receiving private notifications.</p>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-sm font-bold text-navy mb-4 flex items-center gap-2">
          <span className="h-6 w-1 rounded-full bg-modrisk" /> System Configuration
        </h2>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between border-b border-slate-100 pb-3">
            <span className="text-neutral">Application</span>
            <span className="font-semibold text-navy">CalmPulse AI v1.0 (Demo)</span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-3">
            <span className="text-neutral">Storage</span>
            <span className="font-semibold text-navy">Browser localStorage</span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-3">
            <span className="text-neutral">Alert History</span>
            <span className="font-semibold text-navy">Retained locally until cleared</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral">Wearable Integration</span>
            <span className="font-semibold text-navy">Pending (ESP32)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <ToastProvider>
      <DashboardLayout>
        <SettingsInner />
      </DashboardLayout>
    </ToastProvider>
  );
}
