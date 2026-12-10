import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

export default function EmptyState({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center">
      <div className="h-14 w-14 rounded-2xl bg-softcyan flex items-center justify-center text-blue mb-4">
        <Inbox size={26} />
      </div>
      <h3 className="text-base font-bold text-navy">{title}</h3>
      <p className="text-sm text-neutral mt-1 max-w-sm">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
