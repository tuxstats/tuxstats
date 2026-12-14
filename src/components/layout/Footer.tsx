import React from "react";
import Link from "next/link";
import { LogoMark } from "@/components/ui/LogoMark";
import { ArrowUpRight } from "lucide-react";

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
    <footer className="border-t border-[#E4E7E0] bg-[#FBFBF8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <LogoMark size={34} />
              <div>
                <p className="font-heading text-lg font-semibold text-[#121A15]">
                  TuxStats
                </p>
                <p className="font-mono text-[11px] tracking-wider text-[#1F7A3D] uppercase">
                  Linux &amp; OSS research
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4B5751]">
              A non-profit for Linux research and community in Bangladesh.
            </p>
          </div>

          {/* Research Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#121A15] uppercase">
              Research &amp; Data
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.research.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#4B5751] transition-colors hover:text-[#1F7A3D]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Initiative Links */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#121A15] uppercase">
              Initiative
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.initiative.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#4B5751] transition-colors hover:text-[#1F7A3D]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Channels */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-[#121A15] uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B5751]">
              <li>
                <Link
                  href="/collaborate#contact"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#1F7A3D]"
                >
                  Contact Form
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E4E7E0] pt-8 text-xs text-[#6E7872] sm:flex-row sm:items-center">
          <p>
            © 2026 TuxStats
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#4B5751]">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-[#4B5751]">
              Research Principles
            </Link>
            <Link href="/collaborate" className="hover:text-[#4B5751]">
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
