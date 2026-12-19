import React from "react";
import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import { RESEARCH_PUBLICATIONS } from "@/data/research";
import { IllustrativeBadge } from "@/components/ui/IllustrativeBadge";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export function FeaturedResearch() {
  const featured = RESEARCH_PUBLICATIONS.slice(0, 3);

  return (
    <section
      aria-labelledby="featured-research-heading"
      className="border-t border-[#E4E7E0] bg-[#F3F4EF]/50 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E7E0] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#1F7A3D] uppercase">
              Active Protocols &amp; Taxonomies
            </p>
            <h2
              id="featured-research-heading"
              className="mt-2 font-heading text-3xl font-semibold text-[#121A15]"
            >
              Our studies
            </h2>
          </div>
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#1F7A3D] hover:underline"
          >
            All research ({RESEARCH_PUBLICATIONS.length})
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#E4E7E0] bg-[#E4E7E0] lg:grid-cols-3">
          {featured.map((pub, idx) => (
            <FadeIn
              key={pub.slug}
              delay={idx * 0.06}
              className="flex flex-col justify-between bg-white p-7 transition-colors hover:bg-[#FBFBF8]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <IllustrativeBadge status={pub.status} />
                  <span className="font-mono text-[11px] text-[#6E7872]">
                    {pub.version}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-2.5 font-mono text-[11px] text-[#4B5751]">
                  <span className="font-medium text-[#1F7A3D]">{pub.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Globe2 className="h-3 w-3" aria-hidden="true" />
                    {pub.geographicScope}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-xl font-semibold leading-snug text-[#121A15]">
                  <Link
                    href={`/research/${pub.slug}`}
                    className="transition-colors hover:text-[#1F7A3D]"
                  >
                    {pub.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#4B5751]">
                  {pub.shortDescription}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#E4E7E0] pt-4">
                <span className="font-mono text-[11px] text-[#6E7872]">
                  {pub.publicationDate}
                </span>
                <Link
                  href={`/research/${pub.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F7A3D] hover:underline"
                >
                  Read protocol
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
