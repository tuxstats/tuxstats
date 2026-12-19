"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const FAQS = [
  {
    q: "Is TuxStats really a non-profit organization?",
    a: "Yes. TuxStats operates strictly as a non-profit research organization. We do not sell datasets, monetise user profiles, or run commercial ads. Every study, survey schema, and anonymised dataset is published openly for the community.",
  },
  {
    q: "How is TuxStats funded?",
    a: "Our work is sustained by volunteer contributors, community donations, university partnerships, and open-source infrastructure grants. Funding sources never dictate our survey questions or findings.",
  },
  {
    q: "How do you protect survey participants' privacy?",
    a: "We collect only what the research question requires. Primary surveys avoid personally identifiable information (PII), strip raw IP addresses, and aggregate small-cell combinations before any dataset is released publicly.",
  },
  {
    q: "When will the Bangladesh Linux Survey 2026 results be published?",
    a: "The survey protocol (v0.9) is currently in community review. Once data collection closes across divisions and campuses, both the written report and the anonymised CC0 dataset will be published openly on our Research and Insights pages.",
  },
  {
    q: "Can our university club or Linux User Group collaborate?",
    a: "Yes. We actively partner with campus computing clubs, Linux User Groups, and academic departments to host install fests, review bilingual survey questions, and run regional outreach.",
  },
  {
    q: "Are the numbers currently shown on the Insights page real?",
    a: "No—all charts currently on the Insights page are clearly marked as illustrative sample data to preview the dashboard layout while our primary surveys are underway.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#E4E7E0] bg-[#FBFBF8] py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs tracking-wider text-[#1F7A3D] uppercase">
            Questions &amp; Answers
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-heading text-3xl font-semibold tracking-tight text-[#121A15] sm:text-4xl"
          >
            Frequently asked questions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5751]">
            Straight answers about how we operate as a non-profit, how we handle
            privacy, and how you can get involved.
          </p>
        </div>

        <div className="divide-y divide-[#E4E7E0] border-y border-[#E4E7E0] lg:col-span-8">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <FadeIn key={item.q} delay={idx * 0.04}>
                <div className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 text-left"
                  >
                    <span className="font-heading text-lg font-semibold text-[#121A15]">
                      {item.q}
                    </span>
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#E4E7E0] bg-white text-[#1F7A3D]">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-10 text-sm leading-relaxed text-[#4B5751]">
                      {item.a}
                    </p>
                  )}
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
