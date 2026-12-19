import type { Metadata } from "next";
import React from "react";
import { CollaborateForm } from "@/components/collaborate/CollaborateForm";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Collaborate",
  description:
    "Partner with TuxStats on joint Linux research, survey distribution, academic publications, educational workshops, and community events.",
};

const TARGET_AUDIENCES = [
  "Universities & Computing Departments",
  "Independent Research Institutions",
  "Open-Source Foundations",
  "Regional & Campus Linux Communities",
  "Technology Companies (Non-Exclusive)",
  "Independent Researchers & Analysts",
  "Tech & Open-Source Event Organizers",
];

const OPPORTUNITIES = [
  {
    title: "Joint research & publications",
    desc: "Co-design survey instruments, share anonymised datasets, and co-author empirical studies on Linux adoption.",
  },
  {
    title: "Survey distribution",
    desc: "Help reach students, engineers, and sysadmins across Bangladesh and international Linux communities.",
  },
  {
    title: "Data analysis & peer review",
    desc: "Contribute statistical review, reproducible cleaning pipelines, and methodology critiques.",
  },
  {
    title: "Community events & workshops",
    desc: "Co-host install fests, open-source contribution clinics, and Linux literacy workshops.",
  },
  {
    title: "Infrastructure & transparent support",
    desc: "Support survey hosting, Bangla/English translation, and open dataset archiving without affecting editorial independence.",
  },
];

export default function CollaboratePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="border-b border-[#E4E7E0] pb-10">
        <p className="animate-rise font-mono text-xs tracking-wider text-[#1F7A3D] uppercase">
          Collaborate
        </p>
        <h1
          className="animate-rise mt-3 font-heading text-4xl font-bold tracking-tight text-[#121A15] sm:text-5xl"
          style={{ animationDelay: "70ms" }}
        >
          Let&apos;s work together
        </h1>
        <p
          className="animate-rise mt-4 max-w-2xl text-lg leading-relaxed text-[#4B5751]"
          style={{ animationDelay: "140ms" }}
        >
          We partner with universities, Linux user groups, open-source
          foundations, and independent researchers to build credible, open
          ecosystem data.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left: Opportunities & Audiences */}
        <div className="space-y-10 lg:col-span-5">
          <FadeIn>
            <h2 className="font-heading text-xl font-semibold text-[#121A15]">
              Who we work with
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {TARGET_AUDIENCES.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[#E4E7E0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4B5751]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.08}>
            <h2 className="font-heading text-xl font-semibold text-[#121A15]">
              Ways to collaborate
            </h2>
            <div className="mt-4 space-y-5">
              {OPPORTUNITIES.map((op) => (
                <div
                  key={op.title}
                  className="border-l-2 border-[#F2B33D] pl-4"
                >
                  <h3 className="font-heading text-sm font-semibold text-[#121A15]">
                    {op.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5751]">
                    {op.desc}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Right: Contact Form */}
        <FadeIn delay={0.1} className="lg:col-span-7">
          <div id="contact" className="scroll-mt-24">
            <h2 className="mb-4 font-heading text-2xl font-semibold text-[#121A15]">
              Start a conversation
            </h2>
            <CollaborateForm />
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
