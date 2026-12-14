"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { LogoMark } from "@/components/ui/LogoMark";

const NAV_ITEMS = [
  { label: "Research", href: "/research" },
  { label: "Insights", href: "/insights" },
  { label: "Community", href: "/community" },
  { label: "About", href: "/about" },
  { label: "Collaborate", href: "/collaborate" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E4E7E0] bg-[#FBFBF8]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:rounded-sm"
          aria-label="TuxStats Home"
        >
          <LogoMark size={32} className="transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-heading text-base font-semibold tracking-tight text-[#121A15]">
              TuxStats
            </span>
            <span className="font-mono text-[10px] tracking-wider text-[#4B5751] uppercase">
              Linux &amp; OSS Research
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-sm px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#FFFFFF] text-[#1F7A3D]"
                    : "text-[#4B5751] hover:bg-[#F3F4EF] hover:text-[#121A15]"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/community"
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#1F7A3D]/40 bg-[#1F7A3D] px-4 py-2 text-sm font-semibold text-[#FBFBF8] transition-colors hover:bg-[#17562D]"
          >
            Join Our Community
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-sm border border-[#E4E7E0] bg-[#F3F4EF] p-2 text-[#121A15] transition-colors hover:border-[#1F7A3D]/50 md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#E4E7E0] bg-[#FBFBF8] px-4 py-6 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-sm px-3 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-[#FFFFFF] text-[#1F7A3D]"
                      : "text-[#4B5751] hover:bg-[#F3F4EF] hover:text-[#121A15]"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4">
              <Link
                href="/community"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#1F7A3D] px-4 py-3 text-sm font-semibold text-[#FBFBF8] transition-colors hover:bg-[#17562D]"
              >
                Join Our Community
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
