import React from "react";
import { DataStatus } from "@/types";

interface IllustrativeBadgeProps {
  status: DataStatus;
  className?: string;
}

const STATUS_CONFIG: Record<
  DataStatus,
  { label: string; dotColor: string; borderColor: string; textColor: string; bgColor: string }
> = {
  illustrative: {
    label: "ILLUSTRATIVE DEMO",
    dotColor: "bg-amber-400",
    borderColor: "border-amber-300",
    textColor: "text-amber-700",
    bgColor: "bg-amber-50",
  },
  underway: {
    label: "RESEARCH UNDERWAY",
    dotColor: "bg-[#1F7A3D]",
    borderColor: "border-[#1F7A3D]/30",
    textColor: "text-[#1F7A3D]",
    bgColor: "bg-[#1F7A3D]/10",
  },
  verified: {
    label: "PUBLISHED DATASET",
    dotColor: "bg-[#3D8B50]",
    borderColor: "border-[#3D8B50]/30",
    textColor: "text-[#3D8B50]",
    bgColor: "bg-[#3D8B50]/10",
  },
};

export function IllustrativeBadge({ status, className = "" }: IllustrativeBadgeProps) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase ${cfg.borderColor} ${cfg.bgColor} ${cfg.textColor} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dotColor}`} aria-hidden="true" />
      {cfg.label}
    </span>
  );
}
