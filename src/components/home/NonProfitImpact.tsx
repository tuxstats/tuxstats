import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const NONPROFIT_PILLARS = [
  {
    num: "01",
    title: "Program design & evaluation",
    body: "Structuring campus Linux workshops, install fests, and survey drives with measurable learning and adoption outcomes.",
  },
  {
    num: "02",
    title: "Open AI & data policy templates",
    body: "Publishing transparent, privacy-first guidelines on how community data and AI-assisted analysis tools are handled responsibly.",
  },
  {
    num: "03",
    title: "Data visualization & reporting",
    body: "Turning raw survey responses into accessible charts, regional breakdowns, and plain-language public reports.",
  },
  {
    num: "04",
    title: "Grant & donor transparency",
    body: "Documenting how community donations, infrastructure grants, and university support are allocated—with zero hidden commercial ties.",
  },
  {
    num: "05",
    title: "Research & landscape analysis",
    body: "Mapping Linux distribution trends, desktop environments, hardware longevity, and open-source readiness across Bangladesh and beyond.",
  },
];

export function NonProfitImpact() {
  return (
    <section
      id="nonprofit"
      aria-labelledby="nonprofit-heading"
      className="border-t border-[#E4E7E0] bg-[#FBFBF8] py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Non-profit narrative */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs tracking-wider text-[#1F7A3D] uppercase">
            Non-Profit Research Organization
          </p>
          <h2
            id="nonprofit-heading"
            className="mt-3 font-heading text-3xl font-semibold tracking-tight text-[#121A15] sm:text-4xl"
          >
            Built as a pure non-profit for the public good.
          </h2>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-[#4B5751]">
            <p>
              TuxStats operates strictly as a non-profit organization. We do not
              sell user data, run paid telemetry, or accept vendor sponsorships
              that influence our findings. Every survey dataset, schema, and
              methodology report is released freely so students, researchers, and
              communities can build on it without paywalls.
            </p>
            <p>
              Because our work is funded by community donations, institutional
              grants, and volunteer time, our only accountability is to accuracy
              and openness—ensuring Linux and open-source ecosystems in
              Bangladesh and worldwide are represented honestly.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#1F7A3D] hover:underline"
            >
              Read our governance &amp; principles
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: 5 Non-profit focus areas */}
        <ol className="divide-y divide-[#E4E7E0] border-y border-[#E4E7E0] lg:col-span-7">
          {NONPROFIT_PILLARS.map((item, idx) => (
            <li key={item.num}>
              <FadeIn
                delay={idx * 0.05}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[3rem_1fr] sm:items-baseline sm:gap-6"
              >
                <span className="font-mono text-xs font-semibold text-[#1F7A3D]">
                  {item.num}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-[#121A15]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5751]">
                    {item.body}
                  </p>
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
