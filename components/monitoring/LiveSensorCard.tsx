"use client";

import { useState, useEffect } from "react";
import { Heart, Activity as ActivityIcon, Zap } from "lucide-react";
import type { SensorReading } from "@/lib/simulation";

interface LiveSensorCardProps {
  label: string;
  value: number | string;
  unit: string;
  icon: "heart" | "spo2" | "movement" | "activity";
  trend?: "up" | "down" | "stable";
  color?: "blue" | "green" | "orange" | "red";
  lastUpdate?: Date | null;
}

export default function LiveSensorCard({
  label,
  value,
  unit,
  icon,
  trend,
  color = "blue",
  lastUpdate
}: LiveSensorCardProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const iconMap = {
    heart: <Heart size={20} />,
    spo2: <ActivityIcon size={20} />,
    movement: <ActivityIcon size={20} />,
    activity: <Zap size={20} />
  };

  const colorMap = {
    blue: "text-blue",
    green: "text-green",
    orange: "text-orange",
    red: "text-highrisk"
  };

  const bgColorMap = {
    blue: "bg-softcyan",
    green: "bg-mintgreen",
    orange: "bg-modrisk/20",
    red: "bg-highrisk/10"
  };

  return (
    <div className={`${bgColorMap[color]} rounded-xl p-4 border border-modrisk/30`}>
      <div className="flex items-center justify-between mb-2">
        <div className={`${colorMap[color]}`}>{iconMap[icon]}</div>
        {trend && (
          <span className="text-xs text-neutral">
            {trend === "up" && "↑"}
            {trend === "down" && "↓"}
            {trend === "stable" && "→"}
          </span>
        )}
      </div>
      <div className="text-2xl font-bold text-navy">
        {typeof value === "number" ? value.toFixed(1) : value}
        <span className="text-sm font-normal text-neutral ml-1">{unit}</span>
      </div>
      <div className="text-xs text-neutral mt-1">{label}</div>
      {lastUpdate && mounted && (
        <div className="text-xs text-neutral/60 mt-2">
          Updated: {lastUpdate.toLocaleTimeString()}
        </div>
      )}
    </div>
  );
}
