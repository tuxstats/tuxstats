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
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="border-b border-[#243330] pb-8">
        <p className="font-mono text-xs tracking-widest text-[#9BEE50] uppercase">
          TuxStats Research Library
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#F5F7F4] sm:text-5xl">
          Publications &amp; Study Protocols
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A4B0AA]">
          Open-methodology studies, survey protocols, and illustrative ecosystem
          taxonomies. Active studies are clearly distinguished from sample
          frameworks.
        </p>
      </header>

      <div className="mt-10">
        <ResearchLibraryClient />
      </div>
    </div>
  );
}
