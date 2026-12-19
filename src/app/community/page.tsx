import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, GitBranch } from "lucide-react";
import {
  COMMUNITY_ROLES,
  COMMUNITY_EVENTS,
  OPEN_SOURCE_PROJECTS,
} from "@/data/community";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Join TuxStats contributors, researchers, developers, and campus Linux User Groups across Bangladesh and the global open-source community.",
};

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-[#E4E7E0] pb-10">
        <p className="animate-rise font-mono text-xs tracking-wider text-[#1F7A3D] uppercase">
          Community
        </p>
        <h1
          className="animate-rise mt-3 font-heading text-4xl font-bold tracking-tight text-[#121A15] sm:text-5xl"
          style={{ animationDelay: "70ms" }}
        >
          Built with Linux users, not just for them.
        </h1>
        <p
          className="animate-rise mt-4 max-w-2xl text-lg leading-relaxed text-[#4B5751]"
          style={{ animationDelay: "140ms" }}
        >
          TuxStats connects researchers, developers, students, and Linux groups
          across Bangladesh and worldwide. Every survey and workshop relies on
          open participation.
        </p>
        <div
          className="animate-rise mt-7 flex flex-wrap gap-3"
          style={{ animationDelay: "210ms" }}
        >
          <Link
            href="/collaborate#contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#121A15] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1F7A3D]"
          >
            Apply to contribute
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/research/bangladesh-linux-user-survey"
            className="inline-flex items-center gap-2 rounded-md border border-[#CBD1C7] bg-white px-5 py-2.5 text-sm font-semibold text-[#121A15] transition-colors hover:border-[#121A15]"
          >
            Review survey protocol
          </Link>
        </div>
      </header>

      {/* Participation Categories */}
      <section aria-labelledby="roles-heading" className="py-14">
        <h2
          id="roles-heading"
          className="font-heading text-2xl font-semibold text-[#121A15]"
        >
          Ways to participate
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#4B5751]">
          Whether you have ten minutes to answer a survey or want to help run a
          working group, there is a clear role for you.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_ROLES.map((role, idx) => (
            <FadeIn
              key={role.id}
              delay={idx * 0.06}
              className="flex flex-col justify-between rounded-xl border border-[#E4E7E0] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1F7A3D]/40 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-[#1F7A3D] uppercase">
                    {role.category}
                  </span>
                  <span className="rounded-full bg-[#F3F4EF] px-2.5 py-0.5 font-mono text-[10px] text-[#4B5751]">
                    {role.commitment}
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-lg font-semibold text-[#121A15]">
                  {role.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5751]">
                  {role.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E4E7E0] pt-4">
                {role.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#E4E7E0] bg-[#FBFBF8] px-2.5 py-0.5 font-mono text-[10px] text-[#4B5751]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Founding Cohort Banner */}
      <section aria-labelledby="contributors-heading" className="py-4">
        <FadeIn className="rounded-xl border border-[#F2B33D]/40 bg-[#FFF8EA] p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold text-[#8A5A00] uppercase">
                Founding Cohort
              </p>
              <h2
                id="contributors-heading"
                className="mt-2 font-heading text-2xl font-semibold text-[#121A15]"
              >
                Looking for our first volunteer reviewers &amp; builders
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5751]">
                We&apos;re assembling our founding cohort of researchers, data
                analysts, Bangla/English translators, and open-source engineers.
                Contributor credits will be listed publicly as working groups
                publish their first outputs.
              </p>
            </div>
            <Link
              href="/collaborate#contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#121A15] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1F7A3D]"
            >
              Join founding cohort
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* Events & University Collaborations */}
      <section aria-labelledby="events-heading" className="py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="events-heading"
              className="font-heading text-2xl font-semibold text-[#121A15]"
            >
              Events, workshops &amp; working groups
            </h2>
            <div className="mt-6 divide-y divide-[#E4E7E0] border-y border-[#E4E7E0]">
              {COMMUNITY_EVENTS.map((ev, idx) => (
                <FadeIn key={ev.id} delay={idx * 0.06} className="py-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[#1F7A3D]">
                      {ev.type}
                    </span>
                    <span className="rounded-full border border-[#1F7A3D]/25 bg-[#1F7A3D]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#1F7A3D]">
                      {ev.status}
                    </span>
                  </div>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-[#121A15]">
                    {ev.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B5751]">
                    {ev.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-4 font-mono text-[11px] text-[#6E7872]">
                    <span>{ev.location}</span>
                    <span>·</span>
                    <span>{ev.schedule}</span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-heading text-2xl font-semibold text-[#121A15]">
              Campus Linux clubs
            </h2>
            <FadeIn
              delay={0.1}
              className="mt-6 rounded-xl border border-[#E4E7E0] bg-white p-7"
            >
              <p className="text-sm leading-relaxed text-[#4B5751]">
                Student computing clubs and Linux User Groups (LUGs) are central
                to how people first discover Linux. We work with university
                clubs and faculty on:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4B5751]">
                <li className="flex gap-2.5">
                  <span className="text-[#1F7A3D]">·</span>
                  <span>Campus Linux install fests &amp; dual-boot clinics</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="text-[#1F7A3D]">·</span>
                  <span>Distributing the Bangladesh Linux User Survey</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="text-[#1F7A3D]">·</span>
                  <span>Hands-on Git &amp; open-source literacy workshops</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="text-[#1F7A3D]">·</span>
                  <span>Joint studies on computing curriculum readiness</span>
                </li>
              </ul>
              <Link
                href="/collaborate"
                className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#1F7A3D] hover:underline"
              >
                Represent a university club? Talk to us
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Open-Source Projects */}
      <section
        aria-labelledby="oss-heading"
        className="border-t border-[#E4E7E0] pt-14"
      >
        <h2
          id="oss-heading"
          className="font-heading text-2xl font-semibold text-[#121A15]"
        >
          Open-source repositories
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {OPEN_SOURCE_PROJECTS.map((proj, idx) => (
            <FadeIn
              key={proj.id}
              delay={idx * 0.06}
              className="flex flex-col justify-between rounded-xl border border-[#E4E7E0] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#121A15]">
                    <GitBranch className="h-4 w-4 text-[#1F7A3D]" aria-hidden="true" />
                    {proj.name}
                  </span>
                  <span className="font-mono text-[10px] text-[#4B5751]">
                    {proj.license}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5751]">
                  {proj.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E7E0] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#F3F4EF] px-2.5 py-0.5 font-mono text-[10px] text-[#4B5751]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[10px] font-medium text-[#1F7A3D]">
                  {proj.status}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
