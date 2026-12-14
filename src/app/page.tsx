import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StatsOverview } from "@/components/statistics/StatsOverview";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { FeaturedResearch } from "@/components/research/FeaturedResearch";
import { WaysToHelp } from "@/components/home/WaysToHelp";
import { DistroWall } from "@/components/home/DistroWall";
import { Partners } from "@/components/home/Partners";
import { Mission } from "@/components/home/Mission";
import { RecentResearch } from "@/components/home/RecentResearch";
import { SurveyAnnouncement } from "@/components/home/SurveyAnnouncement";

// ponytail: sample numbers for the hero terminal only, swap for survey output once published
const SAMPLE = [
  { name: "Ubuntu", pct: 38 },
  { name: "Debian", pct: 17 },
  { name: "Fedora", pct: 12 },
  { name: "Arch", pct: 10 },
  { name: "Linux Mint", pct: 8 },
  { name: "Other", pct: 15 },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-research-grid">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#FBFBF8]" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Link
              href="#survey"
              className="animate-rise inline-flex items-center gap-2 rounded-full border border-[#E4E7E0] bg-white px-3 py-1 text-xs text-[#4B5751] shadow-sm transition-colors hover:border-[#1F7A3D]/40"
            >
              <span className="rounded-full bg-[#1F7A3D]/10 px-2 py-0.5 font-medium text-[#1F7A3D]">Soon</span>
              Bangladesh Linux Survey 2026
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>

            <h1
              className="animate-rise mt-6 font-heading text-4xl font-bold tracking-tight text-[#121A15] sm:text-5xl lg:text-6xl lg:leading-[1.05]"
              style={{ animationDelay: "80ms" }}
            >
              Open data on how people{" "}
              <span className="relative inline-block">
                actually use
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-[#F2B33D]"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8 C 50 2, 150 2, 198 7"
                    pathLength={1}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    className="animate-draw"
                  />
                </svg>
              </span>{" "}
              Linux.
            </h1>

            <p
              className="animate-rise mt-6 max-w-lg text-lg leading-relaxed text-[#4B5751]"
              style={{ animationDelay: "160ms" }}
            >
              We run community surveys, publish the datasets, and work with Linux
              groups in Bangladesh and beyond.
            </p>

            <div className="animate-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
              <Link
                href="/research"
                className="inline-flex items-center gap-2 rounded-md bg-[#121A15] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                Browse research
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/community"
                className="inline-flex items-center gap-2 rounded-md border border-[#CBD1C7] bg-white px-5 py-3 text-sm font-semibold text-[#121A15] transition-colors hover:border-[#121A15]"
              >
                Join the community
              </Link>
            </div>

            <p
              className="animate-rise mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#6E7872]"
              style={{ animationDelay: "320ms" }}
            >
              <span lang="bn" className="font-bangla text-base font-semibold text-[#121A15]">
                লিনাক্স সবার জন্য
              </span>
              <span aria-hidden="true">·</span>
              <span>Linux for everyone. A non-profit, run with the community.</span>
            </p>
          </div>

          <div className="animate-rise lg:col-span-6" style={{ animationDelay: "200ms" }}>
            <div className="overflow-hidden rounded-xl border border-[#E4E7E0] bg-white shadow-[0_20px_60px_-20px_rgba(18,26,21,0.25)]">
              <div className="flex items-center gap-1.5 border-b border-[#E4E7E0] px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E4E7E0]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E4E7E0]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E4E7E0]" />
                <span className="ml-3 font-mono text-xs text-[#6E7872]">tuxstats</span>
              </div>
              <div className="p-5 font-mono text-[13px] sm:p-6">
                <p className="text-[#4B5751]">
                  <span className="text-[#1F7A3D]">$</span> tuxstats distro --region bd --sample
                </p>
                <ul className="mt-5 space-y-2.5">
                  {SAMPLE.map((d, i) => (
                    <li key={d.name} className="grid grid-cols-[6.5rem_1fr_2.5rem] items-center gap-3">
                      <span className="text-[#121A15]">{d.name}</span>
                      <span className="h-2 rounded-full bg-[#F3F4EF]">
                        <span
                          className="animate-grow-x block h-full rounded-full bg-[#1F7A3D]"
                          style={{ width: `${(d.pct / 38) * 100}%`, animationDelay: `${500 + i * 90}ms` }}
                        />
                      </span>
                      <span className="text-right text-[#4B5751]">{d.pct}%</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-[#6E7872]">
                  # sample data, survey results publish in 2027
                  <span className="animate-blink ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 bg-[#121A15]" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Partners />
      <Mission />
      <SurveyAnnouncement />
      <DistroWall />
      <StatsOverview />
      <WhatWeDo />
      <FeaturedResearch />
      <RecentResearch />
      <WaysToHelp />
    </>
  );
}
