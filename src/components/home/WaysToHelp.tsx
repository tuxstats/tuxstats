import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const WAYS = [
  {
    step: "01",
    title: "Take the survey",
    body: "Answer when it opens, in Bangla or English. Every response helps build an honest baseline.",
    href: "#survey",
    cta: "See what's coming",
  },
  {
    step: "02",
    title: "Bring it to your campus",
    body: "Run a survey drive or an introductory Linux workshop with your university club.",
    href: "/collaborate",
    cta: "Talk to us",
  },
  {
    step: "03",
    title: "Review our methods",
    body: "The protocol is still a draft. Tell us what questions or edge cases we're missing.",
    href: "/research/bangladesh-linux-user-survey",
    cta: "Read the protocol",
  },
  {
    step: "04",
    title: "Build the tooling",
    body: "Contribute to the website, anonymisation scripts, and open data pipelines.",
    href: "/community",
    cta: "Join the community",
  },
];

export function WaysToHelp() {
  return (
    <section
      aria-labelledby="ways-heading"
      className="border-t border-[#E4E7E0] bg-[#FBFBF8] py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2
            id="ways-heading"
            className="font-heading text-3xl font-semibold tracking-tight text-[#121A15] sm:text-4xl"
          >
            Ways to help
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-[#4B5751]">
            We&apos;re a community-run research initiative. Whether you have ten
            minutes or a whole semester, there&apos;s something concrete you can do.
          </p>
          <FadeIn delay={0.1} className="mt-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/community.svg"
              alt="Three people at a workshop table with laptops, a chart on the whiteboard behind them"
              width={640}
              height={480}
              loading="lazy"
              className="w-full max-w-md rounded-xl border border-[#E4E7E0] bg-white p-2"
            />
          </FadeIn>
        </div>

        <ol className="divide-y divide-[#E4E7E0] border-y border-[#E4E7E0] self-start lg:col-span-7">
          {WAYS.map((w, i) => (
            <li key={w.title}>
              <FadeIn delay={i * 0.06}>
                <Link
                  href={w.href}
                  className="group grid grid-cols-1 gap-3 py-6 transition-colors hover:bg-white sm:grid-cols-[3rem_1fr_auto] sm:items-baseline sm:gap-6 sm:px-4"
                >
                  <span className="font-mono text-xs font-semibold text-[#1F7A3D]">
                    {w.step}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-[#121A15] group-hover:text-[#1F7A3D]">
                      {w.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4B5751]">
                      {w.body}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#1F7A3D]">
                    {w.cta}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
