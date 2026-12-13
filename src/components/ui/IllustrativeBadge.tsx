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
    borderColor: "border-amber-400/30",
    textColor: "text-amber-300",
    bgColor: "bg-amber-400/10",
  },
  underway: {
    label: "RESEARCH UNDERWAY",
    dotColor: "bg-[#9BEE50]",
    borderColor: "border-[#9BEE50]/30",
    textColor: "text-[#9BEE50]",
    bgColor: "bg-[#9BEE50]/10",
  },
  verified: {
    label: "PUBLISHED DATASET",
    dotColor: "bg-[#55C95A]",
    borderColor: "border-[#55C95A]/30",
    textColor: "text-[#55C95A]",
    bgColor: "bg-[#55C95A]/10",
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
