import React from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const PILLARS = [
  {
    index: "01",
    title: "Research",
    subtitle: "Surveys and adoption studies",
    description:
      "Linux user surveys with published methods, starting with the Bangladesh Linux User Survey.",
    tags: ["User Surveys", "Methodology", "Open Datasets"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="22" height="20" rx="2" stroke="#1F7A3D" strokeWidth="1.5" />
        <path d="M8 10H20M8 14H16M8 18H13" stroke="#3D8B50" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    index: "02",
    title: "Analytics",
    subtitle: "Distros, desktops, hardware",
    description:
      "Which distros, desktops and display servers people run, with estimates kept apart from measured data.",
    tags: ["Distro Trends", "Hardware", "Visualisation"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M4 22H24" stroke="#E4E7E0" strokeWidth="1.5" />
        <rect x="6" y="14" width="4" height="8" fill="#3D8B50" fillOpacity="0.6" />
        <rect x="12" y="9" width="4" height="13" fill="#3D8B50" />
        <rect x="18" y="5" width="4" height="17" fill="#1F7A3D" />
      </svg>
    ),
  },
  {
    index: "03",
    title: "Community",
    subtitle: "User groups and contributors",
    description:
      "Connecting campus Linux user groups, sysadmins and researchers in Bangladesh and elsewhere.",
    tags: ["Linux User Groups", "Contributors", "Peer Exchange"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="7" r="3" stroke="#1F7A3D" strokeWidth="1.5" />
        <circle cx="7" cy="20" r="3" stroke="#3D8B50" strokeWidth="1.5" />
        <circle cx="21" cy="20" r="3" stroke="#3D8B50" strokeWidth="1.5" />
        <path d="M12.5 9.5L8.5 17.5M15.5 9.5L19.5 17.5M10 20H18" stroke="#4B5751" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    index: "04",
    title: "Education",
    subtitle: "Workshops and first contributions",
    description:
      "Hands-on Linux workshops, and help for students making their first upstream contribution.",
    tags: ["Workshops", "University Outreach", "Documentation"],
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <polygon points="14,4 25,10 14,16 3,10" stroke="#1F7A3D" strokeWidth="1.5" />
        <path d="M7 13V19C7 21 10 23 14 23C18 23 21 21 21 19V13" stroke="#3D8B50" strokeWidth="1.5" />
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
          <h2
            id="what-we-do-heading"
            className="font-heading text-3xl font-semibold tracking-tight text-[#121A15] sm:text-4xl"
          >
            What we do
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5751]">
            Collect the data, publish it openly, and help the people who use
            Linux get more out of it.
          </p>
          <FadeIn delay={0.1} className="mt-8">
            <figure className="group relative overflow-hidden rounded-lg">
              <Image
                src="/images/daffodil-auditorium-talk.jpg"
                alt="A speaker at a Daffodil International University podium presenting to students in an auditorium, with guests seated on stage"
                width={1600}
                height={1200}
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                Daffodil International University
              </figcaption>
            </figure>
          </FadeIn>
        </div>

        {/* 2x2 Asymmetric Pillars */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
          {PILLARS.map((pillar, idx) => (
            <FadeIn
              key={pillar.title}
              delay={idx * 0.08}
              className="group relative flex flex-col justify-between rounded-lg border border-[#E4E7E0] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#1F7A3D]/40 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#3D8B50]">
                    {pillar.index}
                  </span>
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    {pillar.icon}
                  </div>
                </div>
                <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight text-[#121A15]">
                  {pillar.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#1F7A3D]">
                  {pillar.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5751]">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E4E7E0] pt-4">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm bg-[#F3F4EF] px-2 py-1 font-mono text-[10px] text-[#4B5751]"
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
