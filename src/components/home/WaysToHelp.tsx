import React from "react";
import Link from "next/link";
import { ArrowRight, ClipboardList, GraduationCap, SearchCheck, Wrench } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const WAYS = [
  {
    icon: ClipboardList,
    title: "Take the survey",
    body: "Answer when it opens, in Bangla or English. Every response counts.",
    href: "#survey",
    cta: "See what's coming",
  },
  {
    icon: GraduationCap,
    title: "Bring it to your campus",
    body: "Run a survey drive or a Linux workshop with your club.",
    href: "/collaborate",
    cta: "Talk to us",
  },
  {
    icon: SearchCheck,
    title: "Review our methods",
    body: "The protocol is still a draft. Tell us what we're missing.",
    href: "/research/bangladesh-linux-user-survey",
    cta: "Read the protocol",
  },
  {
    icon: Wrench,
    title: "Build the tooling",
    body: "Help with the website, data pipelines and charts.",
    href: "/community",
    cta: "Join the community",
  },
];

export function WaysToHelp() {
  return (
    <section aria-labelledby="ways-heading" className="border-t border-[#E4E7E0] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2 id="ways-heading" className="font-heading text-3xl font-semibold tracking-tight text-[#121A15] sm:text-4xl">
            Ways to help
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-[#4B5751]">
            We&apos;re a community-run non-profit. Whether you have ten minutes
            or a whole semester, there&apos;s something you can do.
          </p>
          <FadeIn delay={0.1} className="mt-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/community.svg"
              alt="Three people at a workshop table with laptops, a chart on the whiteboard behind them"
              width={640}
              height={480}
              loading="lazy"
              className="w-full max-w-md rounded-xl"
            />
          </FadeIn>
        </div>

        <ul className="grid grid-cols-1 gap-4 self-start sm:grid-cols-2 lg:col-span-7">
          {WAYS.map((w, i) => (
            <li key={w.title}>
              <FadeIn delay={i * 0.08} className="h-full">
                <Link
                  href={w.href}
                  className="group flex h-full flex-col rounded-xl border border-[#E4E7E0] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#F2B33D] hover:shadow-[0_12px_30px_-12px_rgba(242,179,61,0.5)]"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2B33D]/20 text-[#8A5A00] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <w.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-[#121A15]">{w.title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-[#4B5751]">{w.body}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F7A3D]">
                    {w.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
