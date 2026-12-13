"use client";

import React, { useState, useSyncExternalStore } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Legend,
} from "recharts";
import { AlertTriangle, Database, Filter, Info } from "lucide-react";
import {
  GeoFilter,
  PeriodFilter,
  DISTRIBUTION_POPULARITY,
  DESKTOP_ENVIRONMENTS,
  REGIONAL_USAGE_DEMO,
  HARDWARE_ARCHITECTURE_DEMO,
  PRIMARY_USE_CASES_DEMO,
  EXPERIENCE_LEVELS_DEMO,
  PROGRAMMING_LANGUAGES_DEMO,
  ADOPTION_TRENDS_DEMO,
} from "@/data/insights";
import { IllustrativeBadge } from "@/components/ui/IllustrativeBadge";

const GEO_OPTIONS: GeoFilter[] = [
  "All Regions",
  "Bangladesh (Illustrative)",
  "Global (Illustrative)",
];

const PERIOD_OPTIONS: PeriodFilter[] = ["2026 Baseline", "2025–2026 Cohort"];

const CHART_PALETTE = [
  "#9BEE50",
  "#55C95A",
  "#3BA573",
  "#2F807A",
  "#5D9E8E",
  "#8FB8A8",
];

function ChartTooltip({
  active,
  payload,
  label,
  suffix = "%",
}: {
  active?: boolean;
  payload?: Array<{ name?: string; value?: number; color?: string }>;
  label?: string;
  suffix?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-sm border border-[#324743] bg-[#050B0D] px-3 py-2 shadow-lg">
      {label && (
        <p className="mb-1 font-mono text-[11px] font-semibold text-[#F5F7F4]">
          {label}
        </p>
      )}
      {payload.map((entry, idx) => (
        <p key={idx} className="font-mono text-xs text-[#A4B0AA]">
          <span style={{ color: entry.color || "#9BEE50" }}>● </span>
          {entry.name}:{" "}
          <span className="font-semibold text-[#F5F7F4]">
            {entry.value}
            {suffix}
          </span>
        </p>
      ))}
    </div>
  );
}

const emptySubscribe = () => () => {};

export function InsightsDashboardClient() {
  const [geoFilter, setGeoFilter] = useState<GeoFilter>("All Regions");
  const [periodFilter, setPeriodFilter] = useState<PeriodFilter>("2026 Baseline");
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const distroData = DISTRIBUTION_POPULARITY[geoFilter];
  const deData = DESKTOP_ENVIRONMENTS[geoFilter];
  const trendData = ADOPTION_TRENDS_DEMO[periodFilter];

  return (
    <div className="space-y-8">
      {/* Mandatory Research Integrity Notice */}
      <div
        role="note"
        aria-label="Illustrative Data Notice"
        className="flex flex-col gap-3 rounded-sm border border-amber-400/35 bg-amber-400/10 p-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
              Illustrative Demo Dataset — Not Measured Survey Findings
            </p>
            <p className="mt-1 text-sm text-[#F5F7F4]/90">
              All visualisations below use clearly labelled illustrative placeholder
              values to demonstrate TuxStats&apos; analytics architecture while the
              Bangladesh Linux User Survey and global cohorts are underway.
            </p>
          </div>
        </div>
        <IllustrativeBadge status="illustrative" className="shrink-0 self-start sm:self-center" />
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-4 rounded-sm border border-[#243330] bg-[#0C1518] p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A4B0AA]">
            <Filter className="h-3.5 w-3.5 text-[#9BEE50]" aria-hidden="true" />
            REGION:
          </span>
          {GEO_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setGeoFilter(opt)}
              className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                geoFilter === opt
                  ? "border-[#9BEE50] bg-[#9BEE50]/15 text-[#9BEE50]"
                  : "border-[#243330] bg-[#050B0D] text-[#A4B0AA] hover:text-[#F5F7F4]"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-[#A4B0AA]">COHORT:</span>
          {PERIOD_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setPeriodFilter(opt)}
              className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                periodFilter === opt
                  ? "border-[#55C95A] bg-[#55C95A]/15 text-[#9BEE50]"
                  : "border-[#243330] bg-[#050B0D] text-[#A4B0AA] hover:text-[#F5F7F4]"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Charts Grid */}
      {!mounted ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-80 animate-pulse rounded-sm border border-[#243330] bg-[#101C1F]"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* 1. Distribution Popularity */}
          <figure className="rounded-sm border border-[#243330] bg-[#101C1F] p-6">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-heading text-lg font-semibold text-[#F5F7F4]">
                  1. Distribution Popularity
                </h2>
                <figcaption className="mt-1 font-mono text-[11px] text-[#A4B0AA]">
                  Illustrative share (%) • Filter: {geoFilter}
                </figcaption>
              </div>
              <IllustrativeBadge status="illustrative" />
            </div>
            <div className="mt-6 h-64 w-full" aria-label="Bar chart of illustrative Linux distribution popularity">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={distroData} layout="vertical" margin={{ left: 16, right: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#243330" horizontal={false} />
                  <XAxis type="number" stroke="#6F7D77" fontSize={11} unit="%" />
                  <YAxis
                    type="category"
                    dataKey="name"
                    stroke="#A4B0AA"
                    fontSize={11}
                    width={125}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="value" name="Share" fill="#9BEE50" radius={[0, 2, 2, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </figure>

          {/* 2. Desktop Environment Distribution */}
          <figure className="rounded-sm border border-[#243330] bg-[#101C1F] p-6">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-heading text-lg font-semibold text-[#F5F7F4]">
                  2. Desktop Environment Distribution
                </h2>
                <figcaption className="mt-1 font-mono text-[11px] text-[#A4B0AA]">
                  Illustrative share (%) • Filter: {geoFilter}
                </figcaption>
              </div>
              <IllustrativeBadge status="illustrative" />
            </div>
            <div className="mt-6 h-64 w-full" aria-label="Donut chart of illustrative desktop environment preferences">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={86}
                    paddingAngle={2}
                  >
                    {deData.map((_, idx) => (
                      <Cell key={idx} fill={CHART_PALETTE[idx % CHART_PALETTE.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                  <Legend wrapperStyle={{ fontSize: "11px", color: "#A4B0AA" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </figure>

          {/* 8. Linux Adoption Trends Over Time (Full Width) */}
          <figure className="rounded-sm border border-[#243330] bg-[#101C1F] p-6 lg:col-span-2">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-heading text-lg font-semibold text-[#F5F7F4]">
                  3. Linux Adoption Trends Over Time
                </h2>
                <figcaption className="mt-1 font-mono text-[11px] text-[#A4B0AA]">
                  Illustrative longitudinal trajectories (%) • Cohort: {periodFilter}
                </figcaption>
              </div>
              <IllustrativeBadge status="illustrative" />
            </div>
            <div className="mt-6 h-72 w-full" aria-label="Area chart of illustrative Linux adoption trends over time">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradGlobal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#9BEE50" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#9BEE50" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradBD" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#55C95A" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#55C95A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#243330" />
                  <XAxis dataKey="period" stroke="#A4B0AA" fontSize={11} />
                  <YAxis stroke="#6F7D77" fontSize={11} unit="%" />
                  <Tooltip content={<ChartTooltip />} />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Area
                    type="monotone"
                    dataKey="globalEstimate"
                    name="Global Desktop Estimate (Demo)"
                    stroke="#9BEE50"
                    fill="url(#gradGlobal)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="bangladeshCohort"
                    name="Bangladesh Cohort Index (Demo)"
                    stroke="#55C95A"
                    fill="url(#gradBD)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </figure>

          {/* 4. Linux Usage by Region */}
          <figure className="rounded-sm border border-[#243330] bg-[#101C1F] p-6">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-heading text-lg font-semibold text-[#F5F7F4]">
                  4. Linux Usage by Region
                </h2>
                <figcaption className="mt-1 font-mono text-[11px] text-[#A4B0AA]">
                  Illustrative geographic distribution (%)
                </figcaption>
              </div>
              <IllustrativeBadge status="illustrative" />
            </div>
            <div className="mt-6 h-60 w-full" aria-label="Bar chart of illustrative regional Linux usage">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={REGIONAL_USAGE_DEMO}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#243330" vertical={false} />
                  <XAxis dataKey="name" stroke="#A4B0AA" fontSize={11} />
                  <YAxis stroke="#6F7D77" fontSize={11} unit="%" />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="value" name="Regional Share" fill="#55C95A" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </figure>

          {/* 5. Hardware Architecture */}
          <figure className="rounded-sm border border-[#243330] bg-[#101C1F] p-6">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-heading text-lg font-semibold text-[#F5F7F4]">
                  5. Hardware Architecture
                </h2>
                <figcaption className="mt-1 font-mono text-[11px] text-[#A4B0AA]">
                  Illustrative CPU architecture breakdown (%)
                </figcaption>
              </div>
              <IllustrativeBadge status="illustrative" />
            </div>
            <div className="mt-6 h-60 w-full" aria-label="Bar chart of illustrative hardware architecture breakdown">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={HARDWARE_ARCHITECTURE_DEMO} layout="vertical" margin={{ left: 24, right: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#243330" horizontal={false} />
                  <XAxis type="number" stroke="#6F7D77" fontSize={11} unit="%" />
                  <YAxis type="category" dataKey="name" stroke="#A4B0AA" fontSize={11} width={145} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="value" name="Share" fill="#3BA573" radius={[0, 2, 2, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </figure>

          {/* 6. Primary Use Cases */}
          <figure className="rounded-sm border border-[#243330] bg-[#101C1F] p-6">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-heading text-lg font-semibold text-[#F5F7F4]">
                  6. Primary Use Cases
                </h2>
                <figcaption className="mt-1 font-mono text-[11px] text-[#A4B0AA]">
                  Illustrative primary workload distribution (%)
                </figcaption>
              </div>
              <IllustrativeBadge status="illustrative" />
            </div>
            <div className="mt-6 h-60 w-full" aria-label="Bar chart of illustrative primary Linux use cases">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={PRIMARY_USE_CASES_DEMO} layout="vertical" margin={{ left: 24, right: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#243330" horizontal={false} />
                  <XAxis type="number" stroke="#6F7D77" fontSize={11} unit="%" />
                  <YAxis type="category" dataKey="name" stroke="#A4B0AA" fontSize={11} width={145} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="value" name="Respondents" fill="#9BEE50" radius={[0, 2, 2, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </figure>

          {/* 7. User Experience Levels */}
          <figure className="rounded-sm border border-[#243330] bg-[#101C1F] p-6">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-heading text-lg font-semibold text-[#F5F7F4]">
                  7. User Experience Levels
                </h2>
                <figcaption className="mt-1 font-mono text-[11px] text-[#A4B0AA]">
                  Illustrative tenure using Linux (%)
                </figcaption>
              </div>
              <IllustrativeBadge status="illustrative" />
            </div>
            <div className="mt-6 h-60 w-full" aria-label="Bar chart of illustrative user experience levels">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={EXPERIENCE_LEVELS_DEMO}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#243330" vertical={false} />
                  <XAxis dataKey="name" stroke="#A4B0AA" fontSize={11} />
                  <YAxis stroke="#6F7D77" fontSize={11} unit="%" />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="value" name="Tenure Share" fill="#55C95A" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </figure>

          {/* 8. Programming Language Preferences */}
          <figure className="rounded-sm border border-[#243330] bg-[#101C1F] p-6 lg:col-span-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-heading text-lg font-semibold text-[#F5F7F4]">
                  8. Programming Language Preferences
                </h2>
                <figcaption className="mt-1 font-mono text-[11px] text-[#A4B0AA]">
                  Illustrative multi-select language usage among Linux developers (%)
                </figcaption>
              </div>
              <IllustrativeBadge status="illustrative" />
            </div>
            <div className="mt-6 h-64 w-full" aria-label="Bar chart of illustrative programming language preferences">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={PROGRAMMING_LANGUAGES_DEMO}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#243330" vertical={false} />
                  <XAxis dataKey="name" stroke="#A4B0AA" fontSize={12} />
                  <YAxis stroke="#6F7D77" fontSize={11} unit="%" />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="value" name="Usage Rate" fill="#9BEE50" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </figure>
        </div>
      )}

      {/* Attribution & Dataset Info */}
      <footer className="grid grid-cols-1 gap-6 rounded-sm border border-[#243330] bg-[#0C1518] p-6 md:grid-cols-2">
        <div className="flex items-start gap-3">
          <Database className="mt-0.5 h-5 w-5 shrink-0 text-[#9BEE50]" aria-hidden="true" />
          <div>
            <h3 className="font-heading text-sm font-semibold text-[#F5F7F4]">
              Dataset Attribution &amp; Versioning
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#A4B0AA]">
              Schema: <code className="font-mono text-[#9BEE50]">tuxstats-insights-demo-v1.0</code>.
              Once the Bangladesh Linux User Survey and partner datasets are
              completed, verified CSV/JSON datasets will replace these illustrative
              placeholders with full citation metadata.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#55C95A]" aria-hidden="true" />
          <div>
            <h3 className="font-heading text-sm font-semibold text-[#F5F7F4]">
              Research Integrity Guarantee
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#A4B0AA]">
              TuxStats separates measured statistics from estimates and illustrative
              prototypes. Every published chart will link directly to sample size,
              collection period, and limitations.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
