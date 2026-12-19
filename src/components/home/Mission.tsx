import React from "react";
import { Database, HeartHandshake, Users } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const VALUES = [
  {
    icon: Database,
    title: "Open datasets",
    body: "Every anonymised dataset and survey schema we publish is free to download and reuse.",
  },
  {
    icon: Users,
    title: "Community first",
    body: "Built with university clubs, local Linux user groups, and volunteer reviewers.",
  },
  {
    icon: HeartHandshake,
    title: "Independent & transparent",
    body: "No vendor agendas, no data sales. Methodology and limitations are published upfront.",
  },
];

const mark = "bg-[linear-gradient(transparent_62%,#F2B33D80_62%)] px-0.5";

export function Mission() {
  return (
    <section aria-labelledby="mission-heading" className="bg-[#FFF8EA] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h2 id="mission-heading" className="font-heading text-sm font-semibold text-[#121A15]">
              Our mission
            </h2>
            <p lang="bn" className="font-bangla text-sm text-[#8A5A00]">
              আমাদের লক্ষ্য
            </p>
            <div className="pointer-events-none relative mt-8 hidden h-28 w-28 lg:block" aria-hidden="true">
              <svg viewBox="0 0 120 120" className="animate-spin-slow h-full w-full">
                <defs>
                  <path id="sticker-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
                </defs>
                <circle cx="60" cy="60" r="58" fill="#F2B33D" />
                <text className="font-heading" fontSize="10" fontWeight="700" fill="#121A15">
                  <textPath href="#sticker-circle" textLength="274" lengthAdjust="spacing">INDEPENDENT · OPEN DATA · COMMUNITY · </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-3xl">🐧</span>
            </div>
          </div>
          <FadeIn className="lg:col-span-9">
            <p className="font-heading text-3xl leading-snug font-semibold tracking-tight text-[#121A15] sm:text-4xl sm:leading-snug lg:text-[44px]">
              Linux in Bangladesh grows through people: campus clubs, late-night
              forum threads, friends installing it for friends. We{" "}
              <span className={mark}>count that growth</span>, share the data
              freely, and <span className={mark}>put it back into the community</span>.
            </p>
          </FadeIn>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-8 border-t border-[#F2B33D]/40 pt-10 sm:grid-cols-3 lg:ml-[25%]">
          {VALUES.map((v, i) => (
            <li key={v.title}>
              <FadeIn delay={0.1 + i * 0.08}>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F2B33D]/25 text-[#8A5A00]">
                  <v.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-[#121A15]">{v.title}</h3>
                <p className="mt-1 leading-relaxed text-[#4B5751]">{v.body}</p>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
