import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "About TuxStats",
  description:
    "How TuxStats started in Bangladesh, our mission, ten research integrity rules, and how we stay independent.",
};

const RESEARCH_PRINCIPLES = [
  "Never fabricate research findings or present simulated numbers as empirical data.",
  "Clearly label simulated, estimated, and sample datasets.",
  "Publish complete survey methodology alongside every study.",
  "Disclose sample sizes, sampling biases, and known limitations.",
  "Protect participant privacy by design and avoid collecting personal data.",
  "Collect only what the research question actually requires.",
  "Credit all third-party datasets, benchmarks, and upstream projects.",
  "Keep measured primary statistics separate from external estimates.",
  "Make survey schemas, cleaning scripts, and analysis reproducible.",
  "Stay transparent about funding, partnerships, and conflicts of interest.",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-[#E4E7E0] pb-10">
        <p className="animate-rise font-mono text-xs tracking-wider text-[#1F7A3D] uppercase">
          About TuxStats
        </p>
        <h1
          className="animate-rise mt-3 font-heading text-4xl font-bold tracking-tight text-[#121A15] sm:text-5xl"
          style={{ animationDelay: "70ms" }}
        >
          Independent Linux &amp; Open-Source Research.
        </h1>
        <p
          className="animate-rise mt-4 max-w-3xl text-lg leading-relaxed text-[#4B5751]"
          style={{ animationDelay: "140ms" }}
        >
          Started in Bangladesh with a global outlook, TuxStats documents how
          people actually use Linux and open-source software through transparent,
          community-run studies.
        </p>
      </header>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 gap-6 border-b border-[#E4E7E0] py-12 md:grid-cols-2">
        <FadeIn className="rounded-xl border border-[#F2B33D]/40 bg-[#FFF8EA] p-7">
          <p className="font-mono text-xs font-semibold text-[#8A5A00] uppercase">
            Mission
          </p>
          <p className="mt-3 font-heading text-xl font-semibold leading-snug text-[#121A15]">
            Collect, analyse, and share reliable data about Linux usage,
            open-source adoption, and the communities behind it.
          </p>
        </FadeIn>

        <FadeIn delay={0.08} className="rounded-xl border border-[#E4E7E0] bg-white p-7">
          <p className="font-mono text-xs font-semibold text-[#1F7A3D] uppercase">
            Vision
          </p>
          <p className="mt-3 font-heading text-xl font-semibold leading-snug text-[#121A15]">
            A more informed, accessible, and inclusive open-source ecosystem—built
            on evidence rather than guesswork.
          </p>
        </FadeIn>
      </section>

      {/* Story */}
      <FadeIn className="space-y-5 border-b border-[#E4E7E0] py-12">
        <h2 className="font-heading text-2xl font-semibold text-[#121A15]">
          Why we started in Bangladesh
        </h2>
        <p className="text-base leading-relaxed text-[#4B5751]">
          Most global Linux and developer surveys focus heavily on North America
          and Western Europe, leaving emerging tech communities under-documented.
          Yet across Bangladesh—from university computer labs in Dhaka,
          Chattogram, and Sylhet to local engineering teams—Linux and open-source
          tools power daily learning and production infrastructure.
        </p>
        <p className="text-base leading-relaxed text-[#4B5751]">
          TuxStats exists to close that visibility gap: starting with the
          Bangladesh Linux User Survey while building open schemas and
          benchmarks useful to the wider Linux community.
        </p>
      </FadeIn>

      {/* 10 Research Principles */}
      <section id="principles" className="border-b border-[#E4E7E0] py-12">
        <h2 className="font-heading text-2xl font-semibold text-[#121A15]">
          Ten rules we work by
        </h2>
        <p className="mt-2 text-sm text-[#4B5751]">
          Every study, chart, and dataset on TuxStats follows these commitments:
        </p>
        <ol className="mt-8 divide-y divide-[#E4E7E0] border-y border-[#E4E7E0]">
          {RESEARCH_PRINCIPLES.map((principle, idx) => (
            <li key={idx}>
              <FadeIn
                delay={idx * 0.03}
                className="flex items-baseline gap-5 py-4 text-sm leading-relaxed text-[#4B5751] sm:px-2"
              >
                <span className="font-mono text-xs font-semibold text-[#1F7A3D]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-[#121A15]">{principle}</span>
              </FadeIn>
            </li>
          ))}
        </ol>
      </section>

      {/* Independence, Legal Status & Governance */}
      <section className="grid grid-cols-1 gap-6 py-12 md:grid-cols-2">
        <FadeIn className="rounded-xl border border-[#E4E7E0] bg-white p-7">
          <p className="font-mono text-xs font-semibold text-[#1F7A3D] uppercase">
            Legal Status
          </p>
          <h3 className="mt-2 font-heading text-lg font-semibold text-[#121A15]">
            Independent &amp; community-run
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5751]">
            TuxStats is an independent research initiative. It is not a
            commercial vendor, and it does not claim to be a registered NGO,
            foundation, charity, or legal non-profit entity. If formal
            registration is established later, it will be documented here.
          </p>
        </FadeIn>

        <FadeIn delay={0.08} className="rounded-xl border border-[#E4E7E0] bg-white p-7">
          <p className="font-mono text-xs font-semibold text-[#1F7A3D] uppercase">
            Governance
          </p>
          <h3 className="mt-2 font-heading text-lg font-semibold text-[#121A15]">
            Founding phase
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5751]">
            TuxStats is coordinated by independent Linux advocates and
            researchers in Bangladesh alongside volunteer contributors. Working
            group charters and peer-review guidelines are maintained openly.
          </p>
          <div className="mt-5 flex flex-wrap gap-5">
            <Link
              href="/community"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#1F7A3D] hover:underline"
            >
              Join as a contributor
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/collaborate"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#121A15] hover:text-[#1F7A3D] hover:underline"
            >
              Partner with us
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
