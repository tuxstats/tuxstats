import React from "react";
import Link from "next/link";
import { ArrowUpRight, Users, Handshake } from "lucide-react";

export function CommunityCtaSection() {
  return (
    <section
      aria-labelledby="community-cta-heading"
      className="border-t border-[#243330] bg-[#050B0D] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-sm border border-[#243330] bg-[#101C1F] p-8 sm:p-12">
          <div className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-widest text-[#9BEE50] uppercase">
                Community &amp; Collaboration
              </p>
              <h2
                id="community-cta-heading"
                className="mt-3 font-heading text-3xl font-semibold tracking-tight text-[#F5F7F4] sm:text-4xl"
              >
                Open source is built together.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A4B0AA]">
                Whether you are a developer building data pipelines, a student
                organising a campus Linux User Group, an academic researcher, or an
                institution supporting open ecosystems—TuxStats is designed for
                collaborative participation.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/community"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#9BEE50] px-5 py-3 text-sm font-semibold text-[#050B0D] transition-colors hover:bg-[#a9f368]"
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                  Become a Contributor
                </Link>
                <Link
                  href="/collaborate"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#324743] bg-[#0C1518] px-5 py-3 text-sm font-semibold text-[#F5F7F4] transition-colors hover:border-[#9BEE50]/60 hover:text-[#9BEE50]"
                >
                  <Handshake className="h-4 w-4" aria-hidden="true" />
                  Partner With Us
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              {[
                { label: "Developers", desc: "Data tooling & web" },
                { label: "Researchers", desc: "Survey design & review" },
                { label: "Students", desc: "Campus LUG chapters" },
                { label: "Institutions", desc: "Joint academic studies" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-sm border border-[#243330] bg-[#050B0D]/80 p-4"
                >
                  <p className="font-heading text-sm font-semibold text-[#F5F7F4]">
                    {item.label}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#A4B0AA]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
