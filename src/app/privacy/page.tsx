import type { Metadata } from "next";
import React from "react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "TuxStats privacy-first research policy: minimal data collection, zero invasive telemetry, and strict participant anonymisation.",
};

const SECTIONS = [
  {
    num: "01",
    title: "Minimal data collection",
    body: "TuxStats collects only the minimum data needed to answer documented research questions. We never sell, rent, or monetise survey responses or visitor data.",
  },
  {
    num: "02",
    title: "Survey participant anonymity",
    body: "Primary surveys like the Bangladesh Linux User Survey are designed to avoid collecting personally identifiable information (PII). Raw IP addresses, browser fingerprints, and hardware serial numbers are never included in public datasets.",
  },
  {
    num: "03",
    title: "Open datasets & aggregation",
    body: "Before any dataset is released publicly, free-text fields are reviewed and small-cell combinations that could inadvertently identify a participant are aggregated or suppressed.",
  },
  {
    num: "04",
    title: "Collaboration inquiries",
    body: "Details submitted via the Collaborate form (name, email, and proposal notes) are used solely to coordinate research partnerships and are never shared with third parties.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="border-b border-[#E4E7E0] pb-8">
        <p className="animate-rise font-mono text-xs tracking-wider text-[#1F7A3D] uppercase">
          Privacy Policy
        </p>
        <h1
          className="animate-rise mt-3 font-heading text-4xl font-bold tracking-tight text-[#121A15]"
          style={{ animationDelay: "70ms" }}
        >
          How we protect participant data
        </h1>
        <p
          className="animate-rise mt-3 font-mono text-xs text-[#6E7872]"
          style={{ animationDelay: "140ms" }}
        >
          Version 1.0 · Effective 2026
        </p>
      </header>

      <FadeIn className="mt-8 rounded-xl border border-[#F2B33D]/40 bg-[#FFF8EA] p-6">
        <p className="text-sm leading-relaxed text-[#121A15]">
          <strong>In short:</strong> No invasive analytics, no ad trackers, and
          no personally identifiable data in any published dataset.
        </p>
      </FadeIn>

      <ol className="mt-10 divide-y divide-[#E4E7E0] border-y border-[#E4E7E0]">
        {SECTIONS.map((s, idx) => (
          <li key={s.num}>
            <FadeIn delay={idx * 0.05} className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-[4rem_1fr]">
              <span className="font-mono text-xs font-semibold text-[#1F7A3D]">
                {s.num}
              </span>
              <div>
                <h2 className="font-heading text-xl font-semibold text-[#121A15]">
                  {s.title}
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[#4B5751]">
                  {s.body}
                </p>
              </div>
            </FadeIn>
          </li>
        ))}
      </ol>
    </div>
  );
}
