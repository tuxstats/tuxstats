import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/MotionPrimitives";

// Text-only stickers, no distro logos (trademarks). Colours loosely follow each project.
const STICKERS = [
  { label: "Ubuntu", bg: "#E95420", fg: "#fff", rot: -6 },
  { label: "Arch, btw", bg: "#1793D1", fg: "#fff", rot: 4 },
  { label: "Debian", bg: "#D70A53", fg: "#fff", rot: -3 },
  { label: "Fedora", bg: "#3C6EB4", fg: "#fff", rot: 7 },
  { label: "Linux Mint", bg: "#87CF3E", fg: "#121A15", rot: -8 },
  { label: "CachyOS", bg: "#00B5A5", fg: "#fff", rot: 3 },
  { label: "NixOS", bg: "#7EBAE4", fg: "#121A15", rot: -4 },
  { label: "openSUSE", bg: "#73BA25", fg: "#121A15", rot: 6 },
  { label: "Pop!_OS", bg: "#48B9C7", fg: "#121A15", rot: -5 },
  { label: "Manjaro", bg: "#35BF5C", fg: "#121A15", rot: 5 },
  { label: "Gentoo", bg: "#54487A", fg: "#fff", rot: -7 },
  { label: "dual-boot 🙃", bg: "#121A15", fg: "#fff", rot: 2 },
  { label: "WSL counts?", bg: "#FFFFFF", fg: "#121A15", rot: -2 },
  { label: "something else", bg: "#F2B33D", fg: "#121A15", rot: 8 },
];

export function DistroWall() {
  return (
    <section aria-labelledby="distro-wall-heading" className="overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 id="distro-wall-heading" className="font-heading text-3xl font-semibold tracking-tight text-[#121A15] sm:text-4xl">
          So, what do you run?
        </h2>
        <p className="mt-3 text-lg text-[#4B5751]">
          Every answer is a data point. Tell us in the survey.
        </p>

        <ul className="mt-12 flex flex-wrap justify-center gap-x-3 gap-y-4" aria-label="Linux distributions">
          {STICKERS.map((s, i) => (
            <li key={s.label}>
              <FadeIn delay={i * 0.04} yOffset={24}>
                <span
                  className="inline-block cursor-default rounded-full px-5 py-2.5 font-heading text-base font-semibold shadow-[0_6px_16px_-6px_rgba(18,26,21,0.35)] ring-1 ring-black/5 transition-transform duration-300 hover:scale-110 hover:rotate-0"
                  style={{ backgroundColor: s.bg, color: s.fg, rotate: `${s.rot}deg` }}
                >
                  {s.label}
                </span>
              </FadeIn>
            </li>
          ))}
        </ul>

        <Link
          href="#survey"
          className="mt-12 inline-flex items-center gap-2 font-hand text-2xl text-[#1F7A3D] hover:underline"
        >
          Count me in when it opens
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
