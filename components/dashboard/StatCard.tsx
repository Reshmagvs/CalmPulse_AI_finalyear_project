import { Users, AlertTriangle, BellRing, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const styles = {
  blue: { icon: "bg-softcyan text-blue", card: "" },
  red: { icon: "bg-highrisk/10 text-highrisk", card: "" },
  orange: { icon: "bg-modrisk/15 text-[#b07d1e]", card: "" },
  green: { icon: "bg-mint text-teal", card: "" },
};

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  color,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: "users" | "alert" | "bell" | "send";
  color: keyof typeof styles;
}) {
  const Icon = { users: Users, alert: AlertTriangle, bell: BellRing, send: Send }[icon];
  return (
    <div className="card p-5 flex items-start gap-4">
      <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center shrink-0", styles[color].icon)}>
        <Icon size={22} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-neutral">{title}</p>
        <p className="text-2xl font-bold text-navy mt-0.5">{value}</p>
        {subtitle && <p className="text-[11px] text-neutral mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}
