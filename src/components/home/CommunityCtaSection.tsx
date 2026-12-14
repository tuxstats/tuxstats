import React from "react";
import Link from "next/link";
import { ArrowUpRight, Users, Handshake } from "lucide-react";

export function CommunityCtaSection() {
  return (
    <section
      aria-labelledby="community-cta-heading"
      className="border-t border-[#E4E7E0] bg-[#FBFBF8] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-sm border border-[#E4E7E0] bg-[#FFFFFF] p-8 sm:p-12">
          <div className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2
                id="community-cta-heading"
                className="font-heading text-3xl font-semibold tracking-tight text-[#121A15] sm:text-4xl"
              >
                Want to help?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5751]">
                Run the survey at your university, review our methods, or help
                build the tooling. Universities and user groups can also partner
                with us on joint studies.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/community"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#1F7A3D] px-5 py-3 text-sm font-semibold text-[#FBFBF8] transition-colors hover:bg-[#17562D]"
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                  Get involved
                </Link>
                <Link
                  href="/collaborate"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#CBD1C7] bg-[#F3F4EF] px-5 py-3 text-sm font-semibold text-[#121A15] transition-colors hover:border-[#1F7A3D]/60 hover:text-[#1F7A3D]"
                >
                  <Handshake className="h-4 w-4" aria-hidden="true" />
                  Partner with us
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
                  className="rounded-sm border border-[#E4E7E0] bg-[#FBFBF8]/80 p-4"
                >
                  <p className="font-heading text-sm font-semibold text-[#121A15]">
                    {item.label}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#4B5751]">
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
