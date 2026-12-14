import React from "react";
import Image from "next/image";
import { ArrowUpRight, Terminal } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

// ponytail: hand-picked list, pull from the arXiv API at build time if this needs to stay fresh
const PAPERS = [
  {
    id: "2611.41856",
    title: "Security Fix Dynamics: the Case of the Linux Kernel",
    authors: "Nicholas C. L. Beale",
    date: "Nov 2026",
    topic: "Kernel",
  },
  {
    id: "2611.37523",
    title: "Trading Joules for Options: Exploring the Energy Price of Building Linux Kernel Configurations",
    authors: "Sophie Fortz et al.",
    date: "Nov 2026",
    topic: "Kernel",
  },
  {
    id: "2611.23584",
    title: "Detecting Empty Abstractions and Pruning Dead Paths in the Linux eBPF Verifier with Abstract Step Functions",
    authors: "Harishankar Vishwanatha et al.",
    date: "Nov 2026",
    topic: "eBPF",
  },
  {
    id: "2612.15912",
    title: "FerroLens: Detecting Flawed Safety Comments and Resulting Soundness Bugs in Rust-for-Linux",
    authors: "Priya Govindasamy et al.",
    date: "Dec 2026",
    topic: "Rust",
  },
  {
    id: "2607.24888",
    title: "Trusting-Trust Attack against an Entire Linux Distribution through Binary Manipulation",
    authors: "Julien Malka et al.",
    date: "Jul 2026",
    topic: "Distributions",
  },
  {
    id: "2512.04859",
    title: "High-Performance DBMSs with io_uring: When and How to use it",
    authors: "Matthias Jasny et al.",
    date: "Dec 2025",
    topic: "io_uring",
  },
];

export function RecentResearch() {
  return (
    <section aria-labelledby="recent-research-heading" className="border-t border-[#E4E7E0] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:self-start lg:sticky lg:top-24">
            <h2
              id="recent-research-heading"
              className="font-heading text-3xl font-semibold tracking-tight text-[#121A15]"
            >
              Recent research
            </h2>
            <p className="mt-4 leading-relaxed text-[#4B5751]">Linux and systems papers from arXiv worth reading.</p>
          <FadeIn delay={0.1} className="mt-8">
            <figure className="group relative overflow-hidden rounded-lg">
              <Image
                src="/images/thinkpad-cachyos-desk.jpg"
                alt="A ThinkPad with a CachyOS sticker on a desk, wired up to a TX50 Pro TV box next to a tablet"
                width={1448}
                height={1086}
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                <Terminal className="h-3 w-3" aria-hidden="true" />
                CachyOS on a ThinkPad
              </figcaption>
            </figure>
          </FadeIn>
          </div>

        <ul className="divide-y divide-[#E4E7E0] border-y border-[#E4E7E0] lg:col-span-8">
          {PAPERS.map((p, i) => (
            <li key={p.id}>
              <FadeIn delay={i * 0.05}>
                <a
                  href={`https://arxiv.org/abs/${p.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 gap-2 py-5 transition-colors hover:bg-white sm:grid-cols-[6rem_1fr_auto] sm:items-baseline sm:gap-6 sm:px-3"
                >
                  <span className="font-mono text-xs text-[#1F7A3D]">{p.topic}</span>
                  <span>
                    <span className="font-medium text-[#121A15] group-hover:underline">{p.title}</span>
                    <span className="mt-1 block text-sm text-[#6E7872]">
                      {p.authors} · arXiv:{p.id}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[#6E7872]">
                    {p.date}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </FadeIn>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
