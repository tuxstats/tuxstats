import React from "react";
import Link from "next/link";
import { LogoMark } from "@/components/ui/LogoMark";
import { ArrowUpRight, Globe2, ShieldCheck } from "lucide-react";

const FOOTER_LINKS = {
  research: [
    { label: "Research Library", href: "/research" },
    { label: "Bangladesh Linux Survey", href: "/research/bangladesh-linux-user-survey" },
    { label: "Analytics Dashboard", href: "/insights" },
    { label: "Methodology & Integrity", href: "/about#principles" },
  ],
  initiative: [
    { label: "Community", href: "/community" },
    { label: "About TuxStats", href: "/about" },
    { label: "Collaborate", href: "/collaborate" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-[#243330] bg-[#050B0D]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <LogoMark size={34} />
              <div>
                <p className="font-heading text-lg font-semibold text-[#F5F7F4]">
                  TuxStats
                </p>
                <p className="font-mono text-[11px] tracking-wider text-[#9BEE50] uppercase">
                  Bangladesh • Global Community
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A4B0AA]">
              An independent Linux and open-source research initiative founded in
              Bangladesh, dedicated to collecting, analysing, and sharing transparent
              ecosystem data.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#A4B0AA]">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Globe2 className="h-3.5 w-3.5 text-[#55C95A]" aria-hidden="true" />
                Independent &amp; Open Research
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <ShieldCheck className="h-3.5 w-3.5 text-[#55C95A]" aria-hidden="true" />
                Privacy-First Methodology
              </span>
            </div>
          </div>

          {/* Research Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#F5F7F4] uppercase">
              Research &amp; Data
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.research.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A4B0AA] transition-colors hover:text-[#9BEE50]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Initiative Links */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#F5F7F4] uppercase">
              Initiative
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.initiative.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A4B0AA] transition-colors hover:text-[#9BEE50]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Channels */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#F5F7F4] uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A4B0AA]">
              <li>
                <Link
                  href="/collaborate#contact"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#9BEE50]"
                >
                  Contact Form
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <span className="block font-mono text-xs text-[#6F7D77]">
                  GitHub &amp; Public Repos:
                </span>
                <span className="text-xs text-[#A4B0AA]">
                  Publishing soon via Collaborations
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#243330] pt-8 text-xs text-[#6F7D77] sm:flex-row sm:items-center">
          <p>
            © 2026 TuxStats Research Initiative. Open-source
            research &amp; community-driven documentation.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#A4B0AA]">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-[#A4B0AA]">
              Research Principles
            </Link>
            <Link href="/collaborate" className="hover:text-[#A4B0AA]">
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
