import React from "react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const PILLARS = [
  {
    index: "01",
    title: "RESEARCH",
    subtitle: "Surveys & Adoption Studies",
    description:
      "Designing transparent, peer-reviewed Linux user surveys and adoption studies—starting with the Bangladesh Linux User Survey and expanding to international cohorts.",
    tags: ["User Surveys", "Methodology", "Open Datasets"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="22" height="20" rx="2" stroke="#9BEE50" strokeWidth="1.5" />
        <path d="M8 10H20M8 14H16M8 18H13" stroke="#55C95A" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    index: "02",
    title: "ANALYTICS",
    subtitle: "Ecosystem & Usage Telemetry",
    description:
      "Tracking distribution popularity, desktop environments, display servers, hardware architectures, and developer workflows with clear distinction between estimates and measured data.",
    tags: ["Distro Trends", "Hardware", "Visualisation"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M4 22H24" stroke="#243330" strokeWidth="1.5" />
        <rect x="6" y="14" width="4" height="8" fill="#55C95A" fillOpacity="0.6" />
        <rect x="12" y="9" width="4" height="13" fill="#55C95A" />
        <rect x="18" y="5" width="4" height="17" fill="#9BEE50" />
      </svg>
    ),
  },
  {
    index: "03",
    title: "COMMUNITY",
    subtitle: "Global & Regional Networks",
    description:
      "Connecting Linux users, system administrators, researchers, and campus user groups across Bangladesh and the global open-source ecosystem.",
    tags: ["Linux User Groups", "Contributors", "Peer Exchange"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="7" r="3" stroke="#9BEE50" strokeWidth="1.5" />
        <circle cx="7" cy="20" r="3" stroke="#55C95A" strokeWidth="1.5" />
        <circle cx="21" cy="20" r="3" stroke="#55C95A" strokeWidth="1.5" />
        <path d="M12.5 9.5L8.5 17.5M15.5 9.5L19.5 17.5M10 20H18" stroke="#A4B0AA" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    index: "04",
    title: "EDUCATION",
    subtitle: "Linux Literacy & Workshops",
    description:
      "Promoting practical Linux literacy, reproducible research tooling, technical workshops, and pathways for students to make their first upstream open-source contribution.",
    tags: ["Workshops", "University Outreach", "Documentation"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <polygon points="14,4 25,10 14,16 3,10" stroke="#9BEE50" strokeWidth="1.5" />
        <path d="M7 13V19C7 21 10 23 14 23C18 23 21 21 21 19V13" stroke="#55C95A" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export function WhatWeDo() {
  return (
    <section
      aria-labelledby="what-we-do-heading"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Editorial Left Column */}
        <div className="lg:col-span-4">
          <p className="font-mono text-xs tracking-widest text-[#9BEE50] uppercase">
            Core Mandate
          </p>
          <h2
            id="what-we-do-heading"
            className="mt-3 font-heading text-3xl font-semibold tracking-tight text-[#F5F7F4] sm:text-4xl"
          >
            Four pillars of open ecosystem research.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A4B0AA]">
            TuxStats bridges empirical data collection with grassroots open-source
            education—documenting how Linux is actually used beyond anecdotal
            assumptions.
          </p>
          <div className="mt-8 border-l-2 border-[#9BEE50]/60 pl-4 font-mono text-xs text-[#A4B0AA]">
            Founded in Bangladesh • Open to global contributors, universities, and
            independent researchers.
          </div>
        </div>

        {/* 2x2 Asymmetric Pillars */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
          {PILLARS.map((pillar, idx) => (
            <FadeIn
              key={pillar.title}
              delay={idx * 0.08}
              className="group relative flex flex-col justify-between rounded-sm border border-[#243330] bg-[#101C1F] p-6 transition-all duration-200 hover:border-[#9BEE50]/50 hover:bg-[#152428]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#55C95A]">
                    PILLAR // {pillar.index}
                  </span>
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    {pillar.icon}
                  </div>
                </div>
                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-[#F5F7F4]">
                  {pillar.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#9BEE50]">
                  {pillar.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A4B0AA]">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#243330] pt-4">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm bg-[#0C1518] px-2 py-1 font-mono text-[10px] text-[#A4B0AA]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
