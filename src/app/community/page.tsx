import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  Users,
  Calendar,
  GraduationCap,
  Code2,
  HeartHandshake,
  ArrowRight,
  GitBranch,
} from "lucide-react";
import {
  COMMUNITY_ROLES,
  COMMUNITY_EVENTS,
  OPEN_SOURCE_PROJECTS,
} from "@/data/community";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Join TuxStats contributors, researchers, developers, and campus Linux User Groups across Bangladesh and the global open-source community.",
};

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-[#243330] pb-10">
        <p className="font-mono text-xs tracking-widest text-[#9BEE50] uppercase">
          People &amp; Participation
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#F5F7F4] sm:text-5xl">
          Built by the Linux &amp; Open-Source Community
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A4B0AA]">
          TuxStats connects researchers, developers, students, and Linux users
          across Bangladesh and worldwide. Every survey, dataset, and educational
          workshop relies on transparent community participation.
        </p>
        <div className="mt-7 flex flex-wrap gap-4">
          <Link
            href="/collaborate#contact"
            className="inline-flex items-center gap-2 rounded-sm bg-[#9BEE50] px-5 py-2.5 text-sm font-semibold text-[#050B0D] transition-colors hover:bg-[#a9f368]"
          >
            Apply to Contribute
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/research/bangladesh-linux-user-survey"
            className="inline-flex items-center gap-2 rounded-sm border border-[#324743] bg-[#0C1518] px-5 py-2.5 text-sm font-semibold text-[#F5F7F4] hover:border-[#9BEE50]/60"
          >
            Review Survey Protocol
          </Link>
        </div>
      </header>

      {/* Participation Categories */}
      <section aria-labelledby="roles-heading" className="py-14">
        <div className="flex items-center gap-2.5">
          <Users className="h-5 w-5 text-[#9BEE50]" aria-hidden="true" />
          <h2 id="roles-heading" className="font-heading text-2xl font-semibold text-[#F5F7F4]">
            Participation Categories
          </h2>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-[#A4B0AA]">
          Whether you have 10 minutes to answer a survey or want to co-lead a
          working group, there is a clear role for you.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_ROLES.map((role) => (
            <div
              key={role.id}
              className="flex flex-col justify-between rounded-sm border border-[#243330] bg-[#101C1F] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#9BEE50] uppercase">
                    {role.category}
                  </span>
                  <span className="rounded-sm bg-[#0C1518] px-2 py-0.5 font-mono text-[10px] text-[#A4B0AA]">
                    {role.commitment}
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-lg font-semibold text-[#F5F7F4]">
                  {role.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A4B0AA]">
                  {role.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#243330] pt-4">
                {role.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-sm border border-[#243330] bg-[#050B0D] px-2 py-0.5 font-mono text-[10px] text-[#A4B0AA]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contributors & Founding Stage Notice */}
      <section
        aria-labelledby="contributors-heading"
        className="border-t border-[#243330] py-14"
      >
        <div className="rounded-sm border border-[#243330] bg-[#0C1518] p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#55C95A] uppercase">
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                Contributors &amp; Volunteer Opportunities
              </div>
              <h2
                id="contributors-heading"
                className="mt-2 font-heading text-2xl font-semibold text-[#F5F7F4]"
              >
                Founding Contributor Cohort Open
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A4B0AA]">
                TuxStats is currently assembling its founding cohort of volunteer
                researchers, data analysts, translators (Bengali/English), and
                open-source engineers. Public contributor credits will be listed
                here as working groups publish their first outputs.
              </p>
            </div>
            <Link
              href="/collaborate#contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-[#9BEE50]/50 bg-[#9BEE50]/10 px-5 py-3 font-mono text-xs font-semibold text-[#9BEE50] hover:bg-[#9BEE50]/20"
            >
              Join Founding Cohort
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Events & University Collaborations */}
      <section aria-labelledby="events-heading" className="border-t border-[#243330] py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <Calendar className="h-5 w-5 text-[#9BEE50]" aria-hidden="true" />
              <h2 id="events-heading" className="font-heading text-2xl font-semibold text-[#F5F7F4]">
                Events, Workshops &amp; Working Groups
              </h2>
            </div>
            <div className="mt-6 space-y-4">
              {COMMUNITY_EVENTS.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-sm border border-[#243330] bg-[#101C1F] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#9BEE50]">{ev.type}</span>
                    <span className="rounded-sm border border-[#55C95A]/30 bg-[#55C95A]/10 px-2 py-0.5 font-mono text-[10px] text-[#55C95A]">
                      {ev.status}
                    </span>
                  </div>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-[#F5F7F4]">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A4B0AA]">{ev.description}</p>
                  <div className="mt-3 flex flex-wrap gap-4 font-mono text-[11px] text-[#6F7D77]">
                    <span>LOCATION: {ev.location}</span>
                    <span>SCHEDULE: {ev.schedule}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-[#9BEE50]" aria-hidden="true" />
              <h2 className="font-heading text-2xl font-semibold text-[#F5F7F4]">
                University Collaborations
              </h2>
            </div>
            <div className="mt-6 rounded-sm border border-[#243330] bg-[#0C1518] p-6">
              <p className="text-sm leading-relaxed text-[#A4B0AA]">
                Campus computing societies and Linux User Groups (LUGs) are vital
                to understanding student adoption of open-source software. We
                partner with university clubs and faculty on:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A4B0AA]">
                <li className="flex gap-2">
                  <span className="text-[#9BEE50]">•</span>
                  <span>Campus Linux install fests &amp; dual-boot clinics</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#9BEE50]">•</span>
                  <span>Distributing the Bangladesh Linux User Survey</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#9BEE50]">•</span>
                  <span>Undergraduate open-source &amp; data literacy workshops</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#9BEE50]">•</span>
                  <span>Joint academic studies on curriculum readiness</span>
                </li>
              </ul>
              <Link
                href="/collaborate"
                className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#9BEE50] hover:underline"
              >
                Represent a university club? Partner with us
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Open-Source Projects */}
      <section aria-labelledby="oss-heading" className="border-t border-[#243330] pt-14">
        <div className="flex items-center gap-2.5">
          <Code2 className="h-5 w-5 text-[#9BEE50]" aria-hidden="true" />
          <h2 id="oss-heading" className="font-heading text-2xl font-semibold text-[#F5F7F4]">
            Open-Source Projects
          </h2>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {OPEN_SOURCE_PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="flex flex-col justify-between rounded-sm border border-[#243330] bg-[#101C1F] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#F5F7F4]">
                    <GitBranch className="h-4 w-4 text-[#9BEE50]" aria-hidden="true" />
                    {proj.name}
                  </span>
                  <span className="font-mono text-[10px] text-[#55C95A]">
                    {proj.license}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#A4B0AA]">
                  {proj.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#243330] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm bg-[#050B0D] px-2 py-0.5 font-mono text-[10px] text-[#A4B0AA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[10px] text-[#9BEE50]">
                  {proj.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
