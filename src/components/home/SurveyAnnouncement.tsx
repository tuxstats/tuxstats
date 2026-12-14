import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

// Figures come from the survey protocol in src/data/research.ts, keep them in sync.
const FACTS = [
  { value: "1,000+", label: "respondents targeted" },
  { value: "6", label: "divisions, Dhaka to Barishal" },
  { value: "বাংলা / EN", label: "bilingual questionnaire" },
  { value: "0", label: "personal data published" },
];

// Status mirrors the protocol in src/data/research.ts (v0.9 draft, community review underway).
const ROADMAP = [
  { title: "Protocol drafted", body: "Survey design v0.9 is written.", state: "done" },
  { title: "Community review", body: "User groups and researchers are reviewing the questions.", state: "now" },
  { title: "Survey opens", body: "Online, in Bangla or English, on any device.", state: "next" },
  { title: "Open results", body: "Findings and the anonymised dataset, free for anyone.", state: "next" },
] as const;

const TOPICS = ["Distros", "Desktops", "Hardware", "Dual-boot", "Barriers to adoption", "Community"];

export function SurveyAnnouncement() {
  return (
    <section id="survey" aria-labelledby="survey-heading" className="scroll-mt-20 bg-[#121A15] py-20 text-white sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs text-white/80">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6FD08C] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6FD08C]" />
            </span>
            Coming soon
          </span>

          <h2 id="survey-heading" className="mt-6 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Bangladesh Linux Survey 2026
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
            The first open, nationwide look at who uses Linux in Bangladesh, what
            they run, and what gets in the way. Results and the anonymised dataset
            will be public.
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <li key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/community"
              className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#121A15] transition-transform hover:-translate-y-0.5"
            >
              Get notified at launch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/collaborate"
              className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/60"
            >
              Bring it to your campus
            </Link>
          </div>
          <Link
            href="/research/bangladesh-linux-user-survey"
            className="mt-6 inline-block text-sm text-white/60 underline-offset-4 hover:text-white hover:underline"
          >
            Read the draft protocol
          </Link>
        </div>

        <div className="self-center lg:col-span-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/survey.svg"
            alt="The survey open on a laptop, asking which distro you use most, with a Bangla and English toggle"
            width={640}
            height={480}
            className="animate-rise w-full rounded-xl"
          />
        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10">
          {FACTS.map((f, i) => (
            <FadeIn key={f.label} delay={i * 0.08} className="bg-[#121A15] p-6 sm:p-8">
              <p className="font-heading text-3xl font-bold sm:text-4xl">{f.value}</p>
              <p className="mt-2 text-sm text-white/60">{f.label}</p>
            </FadeIn>
          ))}
        </div>
        </div>

        <div className="lg:col-span-12">
          <h3 className="font-heading text-sm font-semibold text-white/60">Road to launch</h3>
          <ol className="relative mt-8 grid grid-cols-1 gap-8 sm:grid-cols-4 sm:gap-6">
            {/* track + progress (up to the current step) */}
            <span className="absolute top-[11px] right-0 left-0 hidden h-px bg-white/15 sm:block" aria-hidden="true" />
            <span
              className="animate-grow-x absolute top-[11px] left-0 hidden h-px w-[37.5%] bg-[#6FD08C] sm:block"
              style={{ animationDelay: "300ms" }}
              aria-hidden="true"
            />
            {ROADMAP.map((step, i) => (
              <li key={step.title} className="relative">
                <FadeIn delay={0.15 + i * 0.1}>
                  {step.state === "done" ? (
                    <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#6FD08C] text-[#121A15]">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                  ) : step.state === "now" ? (
                    <span className="relative flex h-6 w-6 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F2B33D] opacity-50" />
                      <span className="relative h-6 w-6 rounded-full border-4 border-[#121A15] bg-[#F2B33D] ring-2 ring-[#F2B33D]" />
                    </span>
                  ) : (
                    <span className="relative block h-6 w-6 rounded-full border-2 border-white/25 bg-[#121A15]" />
                  )}
                  <p className="mt-4 flex items-baseline gap-2 font-heading font-semibold">
                    {step.title}
                    {step.state === "now" && (
                      <span className="font-hand text-lg font-medium text-[#F2B33D]">we&apos;re here</span>
                    )}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-white/60">{step.body}</p>
                  <span className="sr-only">
                    {step.state === "done" ? "Done" : step.state === "now" ? "In progress" : "Upcoming"}
                  </span>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
