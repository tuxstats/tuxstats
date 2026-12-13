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
      className="border-y border-[#243330] bg-[#0C1518]/65 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#243330] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#9BEE50] uppercase">
              Ecosystem Telemetry &amp; Benchmarks
            </p>
            <h2
              id="stats-overview-heading"
              className="mt-2 font-heading text-2xl font-semibold text-[#F5F7F4] sm:text-3xl"
            >
              Research Status &amp; Illustrative Indicators
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#A4B0AA]">
            TuxStats never fabricates empirical findings. Metrics below distinguish
            active research tracks from illustrative demo schemas.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-px bg-[#243330] sm:grid-cols-2 lg:grid-cols-4">
          {HOMEPAGE_STATISTICS.map((metric, index) => (
            <FadeIn
              key={metric.id}
              delay={index * 0.06}
              className="flex flex-col justify-between bg-[#0C1518] p-6 transition-colors hover:bg-[#101C1F]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <IllustrativeBadge status={metric.status} />
                </div>

                <div className="mt-5">
                  <p className="font-mono text-xs text-[#A4B0AA]">{metric.label}</p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-heading text-3xl font-bold tracking-tight text-[#F5F7F4]">
                      {metric.value}
                    </span>
                    {metric.unit && (
                      <span className="font-mono text-xs text-[#55C95A]">
                        {metric.unit}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#A4B0AA]">
                  {metric.description}
                </p>
              </div>

              <div className="mt-6 space-y-1.5 border-t border-[#243330] pt-4 font-mono text-[11px] text-[#6F7D77]">
                <div className="flex justify-between gap-2">
                  <span>SCOPE</span>
                  <span className="text-[#A4B0AA]">{metric.geographicScope}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>PERIOD</span>
                  <span className="text-[#A4B0AA]">{metric.reportingPeriod}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>SOURCE</span>
                  <span className="truncate text-right text-[#A4B0AA]">
                    {metric.source}
                  </span>
                </div>
                {metric.methodologyHref && (
                  <div className="pt-2">
                    <Link
                      href={metric.methodologyHref}
                      className="inline-flex items-center gap-1 text-[#9BEE50] hover:underline"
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
