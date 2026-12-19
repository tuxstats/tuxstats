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
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="border-b border-[#E4E7E0] pb-10">
        <p className="animate-rise font-mono text-xs tracking-wider text-[#1F7A3D] uppercase">
          Insights
        </p>
        <h1
          className="animate-rise mt-3 font-heading text-4xl font-bold tracking-tight text-[#121A15] sm:text-5xl"
          style={{ animationDelay: "70ms" }}
        >
          Linux ecosystem charts
        </h1>
        <p
          className="animate-rise mt-4 max-w-2xl text-lg leading-relaxed text-[#4B5751]"
          style={{ animationDelay: "140ms" }}
        >
          Interactive visualisations of Linux distribution popularity, desktop
          environments, hardware architectures, and developer workflows.
        </p>
      </header>

      <div className="mt-10">
        <InsightsDashboardClient />
      </div>
    </div>
  );
}
