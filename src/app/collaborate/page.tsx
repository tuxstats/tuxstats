import type { Metadata } from "next";
import React from "react";
import { CollaborateForm } from "@/components/collaborate/CollaborateForm";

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
    title: "Joint Research & Academic Publications",
    desc: "Co-design survey instruments, share anonymised datasets, and co-author empirical papers on Linux adoption.",
  },
  {
    title: "Survey Distribution",
    desc: "Help reach students, engineers, and sysadmins across Bangladesh and international Linux communities.",
  },
  {
    title: "Data Analysis & Peer Review",
    desc: "Contribute statistical review, reproducible cleaning pipelines, and methodology critiques.",
  },
  {
    title: "Community Events & Educational Programmes",
    desc: "Co-host install fests, open-source contribution clinics, and Linux literacy workshops.",
  },
  {
    title: "Infrastructure & Transparent Sponsorship",
    desc: "Support survey hosting, bilingual translation, and open dataset archiving without compromising editorial independence.",
  },
];

export default function CollaboratePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="border-b border-[#243330] pb-10">
        <p className="font-mono text-xs tracking-widest text-[#9BEE50] uppercase">
          Institutional &amp; Research Partnerships
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#F5F7F4] sm:text-5xl">
          Collaborate With TuxStats
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A4B0AA]">
          We work with universities, Linux user groups, open-source foundations,
          and independent researchers to build credible, open ecosystem data.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left: Opportunities & Audiences */}
        <div className="space-y-10 lg:col-span-5">
          <section>
            <h2 className="font-heading text-xl font-semibold text-[#F5F7F4]">
              Who We Collaborate With
            </h2>
            <ul className="mt-4 space-y-2">
              {TARGET_AUDIENCES.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-sm border border-[#243330] bg-[#0C1518] px-3.5 py-2.5 text-sm text-[#A4B0AA]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9BEE50]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-[#F5F7F4]">
              Collaboration Opportunities
            </h2>
            <div className="mt-4 space-y-4">
              {OPPORTUNITIES.map((op) => (
                <div
                  key={op.title}
                  className="border-l-2 border-[#55C95A]/60 pl-4"
                >
                  <h3 className="font-heading text-sm font-semibold text-[#F5F7F4]">
                    {op.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A4B0AA]">
                    {op.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Contact Form */}
        <div id="contact" className="lg:col-span-7">
          <h2 className="mb-4 font-heading text-2xl font-semibold text-[#F5F7F4]">
            Start a Conversation
          </h2>
          <CollaborateForm />
        </div>
      </div>
    </div>
  );
}
