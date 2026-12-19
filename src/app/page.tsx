import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Partners } from "@/components/home/Partners";
import { Mission } from "@/components/home/Mission";
import { SurveyAnnouncement } from "@/components/home/SurveyAnnouncement";
import { DistroWall } from "@/components/home/DistroWall";
import { FeaturedResearch } from "@/components/research/FeaturedResearch";
import { RecentResearch } from "@/components/home/RecentResearch";
import { WaysToHelp } from "@/components/home/WaysToHelp";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-research-grid">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#FBFBF8]" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Link
              href="#survey"
              className="animate-rise inline-flex items-center gap-2 rounded-full border border-[#E4E7E0] bg-white px-3 py-1 text-xs text-[#4B5751] shadow-sm transition-colors hover:border-[#1F7A3D]/40"
            >
              <span className="rounded-full bg-[#1F7A3D]/10 px-2 py-0.5 font-medium text-[#1F7A3D]">
                In review
              </span>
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
              We run community surveys, publish the anonymised datasets, and work
              with Linux groups in Bangladesh and beyond.
            </p>

            <div
              className="animate-rise mt-8 flex flex-wrap gap-3"
              style={{ animationDelay: "240ms" }}
            >
              <Link
                href="/research"
                className="inline-flex items-center gap-2 rounded-md bg-[#121A15] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F7A3D]"
              >
                Browse research
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 rounded-md border border-[#CBD1C7] bg-white px-5 py-3 text-sm font-semibold text-[#121A15] transition-colors hover:border-[#121A15]"
              >
                Explore insights
              </Link>
            </div>

            <p
              className="animate-rise mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#6E7872]"
              style={{ animationDelay: "320ms" }}
            >
              <span
                lang="bn"
                className="font-bangla text-base font-semibold text-[#121A15]"
              >
                লিনাক্স সবার জন্য
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Linux for everyone. An independent, community-run research initiative.
              </span>
            </p>
          </div>

          {/* Right: Editorial Field Photo + Active Study Dossier */}
          <div
            className="animate-rise relative lg:col-span-6"
            style={{ animationDelay: "180ms" }}
          >
            <figure className="overflow-hidden rounded-xl border border-[#E4E7E0] bg-white p-2.5 shadow-[0_20px_50px_-24px_rgba(18,26,21,0.28)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src="/images/daffodil-auditorium-talk.jpg"
                  alt="A speaker presenting on Linux and open source to students in an auditorium at Daffodil International University"
                  fill
                  priority
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1">
                <span className="font-hand text-xl text-[#4B5751]">
                  Campus session at Daffodil International University
                </span>
                <span className="font-mono text-[11px] text-[#6E7872]">
                  Dhaka, Bangladesh
                </span>
              </figcaption>
            </figure>

            {/* Grounded Study Ledger Card */}
            <div className="mt-4 rounded-lg border border-[#E4E7E0] bg-white p-4 shadow-sm sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:w-80">
              <div className="flex items-center justify-between border-b border-[#E4E7E0] pb-2.5">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#1F7A3D] uppercase">
                  Active Study • v0.9
                </span>
                <Link
                  href="/research/bangladesh-linux-user-survey"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#4B5751] hover:text-[#121A15] hover:underline"
                >
                  Protocol
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
              <dl className="mt-3 grid grid-cols-3 gap-2 font-mono text-xs">
                <div>
                  <dt className="text-[10px] text-[#6E7872] uppercase">Target</dt>
                  <dd className="mt-0.5 font-semibold text-[#121A15]">n ≥ 1,000</dd>
                </div>
                <div>
                  <dt className="text-[10px] text-[#6E7872] uppercase">Scope</dt>
                  <dd className="mt-0.5 font-semibold text-[#121A15]">6 Divs</dd>
                </div>
                <div>
                  <dt className="text-[10px] text-[#6E7872] uppercase">Data</dt>
                  <dd className="mt-0.5 font-semibold text-[#1F7A3D]">Open CC0</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <Partners />
      <Mission />
      <SurveyAnnouncement />
      <DistroWall />
      <FeaturedResearch />
      <RecentResearch />
      <WaysToHelp />
    </>
  );
}
