"use client";

import { useState, createContext, useContext, ReactNode } from "react";
import { CheckCircle2, XCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastType = "success" | "error" | "info";
interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

const ToastContext = createContext<(message: string, type?: ToastType) => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

let toastId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = (message: string, type: ToastType = "info") => {
    const id = ++toastId;
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4500);
  };

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] space-y-2 w-[320px] max-w-[calc(100vw-2rem)]">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              "flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg bg-white",
              t.type === "success" && "border-lowrisk/40",
              t.type === "error" && "border-highrisk/40",
              t.type === "info" && "border-blue/30"
            )}
          >
            {t.type === "success" && <CheckCircle2 size={18} className="text-lowrisk shrink-0 mt-0.5" />}
            {t.type === "error" && <XCircle size={18} className="text-highrisk shrink-0 mt-0.5" />}
            {t.type === "info" && <Info size={18} className="text-blue shrink-0 mt-0.5" />}
            <p className="text-sm text-navy flex-1">{t.message}</p>
            <button onClick={() => setToasts((x) => x.filter((y) => y.id !== t.id))} className="text-neutral hover:text-navy">
              <X size={15} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
