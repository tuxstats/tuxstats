import type { Metadata } from "next";
import React from "react";
import { InsightsDashboardClient } from "@/components/charts/InsightsDashboardClient";

export const metadata: Metadata = {
  title: "Insights & Linux Analytics",
  description:
    "Interactive Linux ecosystem analytics dashboard covering distributions, desktop environments, regional usage, hardware architecture, and adoption trends.",
};

export default function InsightsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="border-b border-[#243330] pb-8">
        <p className="font-mono text-xs tracking-widest text-[#9BEE50] uppercase">
          Interactive Analytics Platform
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#F5F7F4] sm:text-5xl">
          Linux Ecosystem Insights
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A4B0AA]">
          Explore interactive visualisations of Linux distribution popularity,
          desktop environments, hardware architectures, and developer workflows.
        </p>
      </header>

      <div className="mt-10">
        <InsightsDashboardClient />
      </div>
    </div>
  );
}
