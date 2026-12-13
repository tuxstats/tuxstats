import React from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, Users } from "lucide-react";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { StatsOverview } from "@/components/statistics/StatsOverview";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { FeaturedResearch } from "@/components/research/FeaturedResearch";
import { CommunityCtaSection } from "@/components/home/CommunityCtaSection";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-research-grid py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-sm border border-[#243330] bg-[#0C1518] px-3 py-1.5 font-mono text-[11px] tracking-widest text-[#9BEE50] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9BEE50]" aria-hidden="true" />
                INDEPENDENT • OPEN • COMMUNITY-DRIVEN
              </div>

              <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight text-[#F5F7F4] sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
                Understanding the Linux Ecosystem.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A4B0AA] sm:text-lg">
                TuxStats is an independent initiative to collect, analyse and share
                reliable data about Linux usage, open-source adoption, and the
                communities that power it.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#9BEE50] px-5 py-3 text-sm font-semibold text-[#050B0D] transition-colors hover:bg-[#a9f368]"
                >
                  <BarChart3 className="h-4 w-4" aria-hidden="true" />
                  Explore the Latest Stats
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/community"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#324743] bg-[#0C1518] px-5 py-3 text-sm font-semibold text-[#F5F7F4] transition-colors hover:border-[#9BEE50]/60 hover:text-[#9BEE50]"
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                  Join the Community
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#243330] pt-6 font-mono text-xs text-[#6F7D77]">
                <span>FOUNDED IN BANGLADESH</span>
                <span>•</span>
                <span>GLOBAL RESEARCH SCOPE</span>
                <span>•</span>
                <span>OPEN METHODOLOGY</span>
              </div>
            </div>

            {/* Right Abstract Node-Penguin Visual */}
            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      <StatsOverview />
      <WhatWeDo />
      <FeaturedResearch />
      <CommunityCtaSection />
    </>
  );
}
