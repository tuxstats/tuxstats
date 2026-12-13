import React from "react";
import Link from "next/link";
import { ArrowRight, FileText, Globe2 } from "lucide-react";
import { RESEARCH_PUBLICATIONS } from "@/data/research";
import { IllustrativeBadge } from "@/components/ui/IllustrativeBadge";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export function FeaturedResearch() {
  const featured = RESEARCH_PUBLICATIONS.slice(0, 3);

  return (
    <section
      aria-labelledby="featured-research-heading"
      className="border-t border-[#243330] bg-[#0C1518]/50 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#9BEE50] uppercase">
              Publications &amp; Study Protocols
            </p>
            <h2
              id="featured-research-heading"
              className="mt-2 font-heading text-3xl font-semibold text-[#F5F7F4]"
            >
              Featured Research
            </h2>
          </div>
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#9BEE50] hover:underline"
          >
            Browse full research library
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featured.map((pub, idx) => (
            <FadeIn
              key={pub.slug}
              delay={idx * 0.08}
              className="flex flex-col justify-between rounded-sm border border-[#243330] bg-[#101C1F] p-6 transition-colors hover:border-[#324743]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <IllustrativeBadge status={pub.status} />
                  <span className="font-mono text-[11px] text-[#A4B0AA]">
                    {pub.publicationDate}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3 font-mono text-[11px] text-[#55C95A]">
                  <span>{pub.category}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Globe2 className="h-3 w-3" aria-hidden="true" />
                    {pub.geographicScope}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-xl font-semibold leading-snug text-[#F5F7F4]">
                  <Link
                    href={`/research/${pub.slug}`}
                    className="hover:text-[#9BEE50] transition-colors"
                  >
                    {pub.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A4B0AA]">
                  {pub.shortDescription}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#243330] pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#6F7D77]">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  {pub.version}
                </span>
                <Link
                  href={`/research/${pub.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9BEE50] hover:underline"
                >
                  Read research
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
