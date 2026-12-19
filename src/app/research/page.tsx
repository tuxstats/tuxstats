import type { Metadata } from "next";
import React from "react";
import { ResearchLibraryClient } from "@/components/research/ResearchLibraryClient";

export const metadata: Metadata = {
  title: "Research Library",
  description:
    "Explore TuxStats publications, study protocols, and open-methodology research on Linux adoption in Bangladesh and globally.",
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="border-b border-[#E4E7E0] pb-10">
        <p className="animate-rise font-mono text-xs tracking-wider text-[#1F7A3D] uppercase">
          Research
        </p>
        <h1
          className="animate-rise mt-3 font-heading text-4xl font-bold tracking-tight text-[#121A15] sm:text-5xl"
          style={{ animationDelay: "70ms" }}
        >
          Studies &amp; draft protocols
        </h1>
        <p
          className="animate-rise mt-4 max-w-2xl text-lg leading-relaxed text-[#4B5751]"
          style={{ animationDelay: "140ms" }}
        >
          Open-methodology studies, survey protocols, and sample ecosystem
          frameworks. Active studies are clearly marked apart from sample drafts.
        </p>
      </header>

      <div className="mt-10">
        <ResearchLibraryClient />
      </div>
    </div>
  );
}
