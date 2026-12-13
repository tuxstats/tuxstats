import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ShieldCheck, Globe2, Scale, Compass, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About TuxStats",
  description:
    "Learn about TuxStats' origin in Bangladesh, global research mission, 10 research integrity principles, independence, and governance.",
};

const RESEARCH_PRINCIPLES = [
  "Never fabricate research findings or present simulated numbers as empirical data.",
  "Clearly identify simulated, estimated, and illustrative demo datasets.",
  "Publish complete research methodology alongside every study.",
  "Disclose sample sizes, sampling biases, and known limitations.",
  "Respect participant privacy by design and avoid unnecessary personal data.",
  "Minimise data collection to strictly what the research question requires.",
  "Attribute all third-party datasets, benchmarks, and upstream projects.",
  "Distinguish measured primary statistics from external estimates.",
  "Make survey schemas, cleaning scripts, and analysis reproducible.",
  "Maintain full transparency regarding funding, partnerships, and conflicts of interest.",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-[#243330] pb-10">
        <p className="font-mono text-xs tracking-widest text-[#9BEE50] uppercase">
          About the Initiative
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#F5F7F4] sm:text-5xl">
          Independent Linux &amp; Open-Source Research.
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A4B0AA]">
          Founded in Bangladesh with a global research and community vision,
          TuxStats exists to understand, document, and strengthen the Linux and
          open-source ecosystem through transparent, community-driven data.
        </p>
      </header>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 gap-6 border-b border-[#243330] py-12 md:grid-cols-2">
        <div className="rounded-sm border border-[#243330] bg-[#101C1F] p-6">
          <div className="flex items-center gap-2 font-mono text-xs text-[#9BEE50] uppercase">
            <Compass className="h-4 w-4" aria-hidden="true" />
            Our Mission
          </div>
          <p className="mt-3 text-base leading-relaxed text-[#F5F7F4]">
            To collect, analyse and share reliable data about Linux usage,
            open-source adoption, and the communities that power it.
          </p>
        </div>

        <div className="rounded-sm border border-[#243330] bg-[#101C1F] p-6">
          <div className="flex items-center gap-2 font-mono text-xs text-[#55C95A] uppercase">
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            Our Vision
          </div>
          <p className="mt-3 text-base leading-relaxed text-[#F5F7F4]">
            A more informed, accessible, and inclusive open-source ecosystem.
          </p>
        </div>
      </section>

      {/* Our Story: Bangladesh Origin & Global Ambitions */}
      <section className="space-y-5 border-b border-[#243330] py-12">
        <h2 className="font-heading text-2xl font-semibold text-[#F5F7F4]">
          Bangladesh Origin, Global Outlook
        </h2>
        <p className="text-base leading-relaxed text-[#A4B0AA]">
          Most global Linux and developer surveys focus heavily on North America
          and Western Europe, leaving emerging technology ecosystems
          under-documented. Yet across Bangladesh—from university computer labs
          in Dhaka, Chattogram, and Sylhet to remote engineering teams—Linux and
          open-source tools power education, research, and software infrastructure.
        </p>
        <p className="text-base leading-relaxed text-[#A4B0AA]">
          TuxStats was initiated to close that visibility gap: starting with
          rigorous regional studies like the Bangladesh Linux User Survey while
          building open schemas and collaborative benchmarks applicable to the
          global Linux community.
        </p>
      </section>

      {/* 10 Research Principles */}
      <section id="principles" className="border-b border-[#243330] py-12">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-[#9BEE50]" aria-hidden="true" />
          <h2 className="font-heading text-2xl font-semibold text-[#F5F7F4]">
            Research Principles &amp; Integrity
          </h2>
        </div>
        <p className="mt-2 text-sm text-[#A4B0AA]">
          Credibility is the foundation of TuxStats. Every study and visualisation
          adheres to ten core principles:
        </p>
        <ol className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
          {RESEARCH_PRINCIPLES.map((principle, idx) => (
            <li
              key={idx}
              className="flex gap-3 rounded-sm border border-[#243330] bg-[#0C1518] p-4 text-sm leading-relaxed text-[#A4B0AA]"
            >
              <span className="font-mono text-xs font-semibold text-[#9BEE50]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{principle}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Independence, Legal Status & Governance */}
      <section className="grid grid-cols-1 gap-8 py-12 md:grid-cols-2">
        <div className="rounded-sm border border-[#243330] bg-[#0C1518] p-6">
          <div className="flex items-center gap-2 font-mono text-xs text-[#9BEE50] uppercase">
            <Scale className="h-4 w-4" aria-hidden="true" />
            Legal Status &amp; Independence
          </div>
          <h3 className="mt-3 font-heading text-lg font-semibold text-[#F5F7F4]">
            Honest Organisational Identity
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#A4B0AA]">
            TuxStats operates as an independent, community-driven research
            initiative. It is not a commercial vendor, and it does not claim to be
            a registered NGO, foundation, charity, or legal non-profit entity.
            Should formal governance or legal registration be established in the
            future, it will be documented transparently here.
          </p>
        </div>

        <div className="rounded-sm border border-[#243330] bg-[#0C1518] p-6">
          <h3 className="font-heading text-lg font-semibold text-[#F5F7F4]">
            Team &amp; Governance
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#A4B0AA]">
            TuxStats is currently in its founding phase, coordinated by independent
            Linux advocates and researchers in Bangladesh alongside open
            community contributors. Working group charters and peer-review
            guidelines are being formalised openly.
          </p>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link
              href="/community"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#9BEE50] hover:underline"
            >
              Join as a contributor
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/collaborate"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#55C95A] hover:underline"
            >
              Institutional collaboration
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
