import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOMEPAGE_STATISTICS } from "@/data/statistics";
import { IllustrativeBadge } from "@/components/ui/IllustrativeBadge";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export function StatsOverview() {
  return (
    <section
      aria-labelledby="stats-overview-heading"
      className="border-y border-[#E4E7E0] bg-[#F3F4EF]/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E7E0] pb-6 sm:flex-row sm:items-end">
          <div>
            <h2
              id="stats-overview-heading"
              className="font-heading text-2xl font-semibold text-[#121A15] sm:text-3xl"
            >
              Where things stand
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#4B5751]">
            Each figure is marked as either active research or sample data.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-px bg-[#E4E7E0] sm:grid-cols-2 lg:grid-cols-4">
          {HOMEPAGE_STATISTICS.map((metric, index) => (
            <FadeIn
              key={metric.id}
              delay={index * 0.06}
              className="flex flex-col justify-between bg-[#F3F4EF] p-6 transition-colors hover:bg-[#FFFFFF]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <IllustrativeBadge status={metric.status} />
                </div>

                <div className="mt-5">
                  <p className="font-mono text-xs text-[#4B5751]">{metric.label}</p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-heading text-3xl font-bold tracking-tight text-[#121A15]">
                      {metric.value}
                    </span>
                    {metric.unit && (
                      <span className="font-mono text-xs text-[#3D8B50]">
                        {metric.unit}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#4B5751]">
                  {metric.description}
                </p>
              </div>

              <div className="mt-6 space-y-1.5 border-t border-[#E4E7E0] pt-4 font-mono text-[11px] text-[#6E7872]">
                <div className="flex justify-between gap-2">
                  <span>SCOPE</span>
                  <span className="text-[#4B5751]">{metric.geographicScope}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>PERIOD</span>
                  <span className="text-[#4B5751]">{metric.reportingPeriod}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>SOURCE</span>
                  <span className="truncate text-right text-[#4B5751]">
                    {metric.source}
                  </span>
                </div>
                {metric.methodologyHref && (
                  <div className="pt-2">
                    <Link
                      href={metric.methodologyHref}
                      className="inline-flex items-center gap-1 text-[#1F7A3D] hover:underline"
                    >
                      View methodology
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
