"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, HeartHandshake, CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const TIERS = [
  {
    amount: "৳500 / $5",
    label: "Survey hosting",
    desc: "Covers a month of privacy-first questionnaire bandwidth.",
  },
  {
    amount: "৳1,500 / $15",
    label: "Campus outreach",
    desc: "Helps print bilingual flyers and workshop handouts for student LUGs.",
  },
  {
    amount: "৳5,000 / $50",
    label: "Open data archive",
    desc: "Supports dataset cleaning, documentation, and public archiving.",
  },
];

export function DonateSection() {
  const [selectedTier, setSelectedTier] = useState(1);
  const [pledged, setPledged] = useState(false);

  return (
    <section
      id="donate"
      aria-labelledby="donate-heading"
      className="scroll-mt-20 border-t border-[#E4E7E0] bg-[#FFF8EA] py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <FadeIn className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F2B33D]/60 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#8A5A00] uppercase">
            <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
            100% Non-Profit · Community Funded
          </span>

          <h2
            id="donate-heading"
            className="mt-5 font-heading text-3xl font-bold tracking-tight text-[#121A15] sm:text-4xl"
          >
            Support independent Linux research.
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4B5751]">
            As a pure non-profit organization, TuxStats never sells data or runs
            paywalls. Contributions go directly toward survey infrastructure,
            Bangla/English translation, campus workshops, and publishing open
            datasets for everyone.
          </p>

          <ul className="mt-6 space-y-2 text-sm text-[#4B5751]">
            <li className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1F7A3D]" aria-hidden="true" />
              Zero commercial tracking or vendor-sponsored results
            </li>
            <li className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1F7A3D]" aria-hidden="true" />
              All funded datasets released under open CC0 / CC-BY licenses
            </li>
            <li className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1F7A3D]" aria-hidden="true" />
              Annual transparent breakdown of grants and expenses
            </li>
          </ul>
        </FadeIn>

        {/* Right Interactive Support Box */}
        <FadeIn delay={0.08} className="lg:col-span-6">
          <div className="rounded-xl border border-[#E4E7E0] bg-white p-6 shadow-sm sm:p-8">
            <p className="font-mono text-xs font-semibold text-[#1F7A3D] uppercase">
              Choose a support tier
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {TIERS.map((tier, idx) => {
                const active = selectedTier === idx;
                return (
                  <button
                    key={tier.amount}
                    type="button"
                    onClick={() => {
                      setSelectedTier(idx);
                      setPledged(false);
                    }}
                    className={`rounded-lg border p-4 text-left transition-all ${
                      active
                        ? "border-[#1F7A3D] bg-[#1F7A3D]/5 ring-1 ring-[#1F7A3D]"
                        : "border-[#E4E7E0] bg-[#FBFBF8] hover:border-[#CBD1C7]"
                    }`}
                  >
                    <p className="font-heading text-base font-bold text-[#121A15]">
                      {tier.amount}
                    </p>
                    <p className="mt-1 font-mono text-[11px] font-medium text-[#1F7A3D]">
                      {tier.label}
                    </p>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-sm text-[#4B5751]">
              {TIERS[selectedTier].desc}
            </p>

            {pledged ? (
              <div className="mt-6 flex items-start gap-3 rounded-lg border border-[#1F7A3D]/30 bg-[#1F7A3D]/10 p-4 text-sm text-[#121A15]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1F7A3D]" aria-hidden="true" />
                <div>
                  <p className="font-semibold">
                    Thank you for wanting to support ({TIERS[selectedTier].amount})!
                  </p>
                  <p className="mt-1 text-xs text-[#4B5751]">
                    Direct online payment processing is being set up. To make an
                    early contribution or institutional grant, please reach out via{" "}
                    <Link href="/collaborate#contact" className="font-semibold text-[#1F7A3D] underline">
                      our contact form
                    </Link>
                    .
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPledged(true)}
                  className="inline-flex items-center gap-2 rounded-md bg-[#121A15] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F7A3D]"
                >
                  Support {TIERS[selectedTier].amount}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  href="/collaborate#contact"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD1C7] bg-white px-4 py-3 text-sm font-semibold text-[#121A15] transition-colors hover:border-[#121A15]"
                >
                  Institutional grant / sponsorship
                </Link>
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
