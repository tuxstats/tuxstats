"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowRight, Globe2, Calendar, FileText, X } from "lucide-react";
import { RESEARCH_PUBLICATIONS } from "@/data/research";
import { GeographicScope, ResearchCategory } from "@/types";
import { IllustrativeBadge } from "@/components/ui/IllustrativeBadge";

const CATEGORIES: ("All" | ResearchCategory)[] = [
  "All",
  "Linux Adoption",
  "Distribution Trends",
  "Desktop Environments",
  "Hardware & Computing",
  "Open-Source Ecosystem",
];

const SCOPES: ("All" | GeographicScope)[] = ["All", "Bangladesh", "Global", "South Asia"];

export function ResearchLibraryClient() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ResearchCategory>("All");
  const [selectedScope, setSelectedScope] = useState<"All" | GeographicScope>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESEARCH_PUBLICATIONS.filter((pub) => {
      const matchesCategory =
        selectedCategory === "All" || pub.category === selectedCategory;
      const matchesScope =
        selectedScope === "All" || pub.geographicScope === selectedScope;
      const matchesQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.shortDescription.toLowerCase().includes(q) ||
        pub.category.toLowerCase().includes(q) ||
        pub.geographicScope.toLowerCase().includes(q);
      return matchesCategory && matchesScope && matchesQuery;
    });
  }, [query, selectedCategory, selectedScope]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("All");
    setSelectedScope("All");
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Controls */}
      <div className="rounded-sm border border-[#E4E7E0] bg-[#F3F4EF] p-5">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Search Input */}
          <div className="relative lg:col-span-5">
            <label htmlFor="research-search" className="sr-only">
              Search research publications
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6E7872]"
              aria-hidden="true"
            />
            <input
              id="research-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, topics, or regions..."
              className="w-full rounded-sm border border-[#E4E7E0] bg-[#FBFBF8] py-2.5 pr-4 pl-10 text-sm text-[#121A15] placeholder-[#6E7872] focus:border-[#1F7A3D] focus:outline-none"
            />
          </div>

          {/* Scope Filter */}
          <div className="flex flex-wrap items-center gap-2 lg:col-span-7 lg:justify-end">
            <span className="font-mono text-[11px] text-[#6E7872] uppercase">
              Scope:
            </span>
            {SCOPES.map((scope) => {
              const active = selectedScope === scope;
              return (
                <button
                  key={scope}
                  type="button"
                  onClick={() => setSelectedScope(scope)}
                  className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? "border-[#1F7A3D] bg-[#1F7A3D]/15 text-[#1F7A3D]"
                      : "border-[#E4E7E0] bg-[#FBFBF8] text-[#4B5751] hover:border-[#CBD1C7] hover:text-[#121A15]"
                  }`}
                >
                  {scope}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E4E7E0] pt-4">
          <span className="font-mono text-[11px] text-[#6E7872] uppercase">
            Category:
          </span>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#3D8B50] bg-[#3D8B50]/15 text-[#1F7A3D]"
                    : "border-[#E4E7E0] bg-[#FBFBF8] text-[#4B5751] hover:border-[#CBD1C7] hover:text-[#121A15]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between font-mono text-xs text-[#4B5751]">
        <span>
          Showing {filtered.length} of {RESEARCH_PUBLICATIONS.length} research records
        </span>
        {(query || selectedCategory !== "All" || selectedScope !== "All") && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-[#1F7A3D] hover:underline"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear filters
          </button>
        )}
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-sm border border-[#E4E7E0] bg-[#F3F4EF] p-12 text-center">
          <p className="font-heading text-lg font-semibold text-[#121A15]">
            No matching research records found
          </p>
          <p className="mt-2 text-sm text-[#4B5751]">
            Try adjusting your search query, geographic scope, or category filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-sm bg-[#1F7A3D] px-4 py-2 text-xs font-semibold text-[#FBFBF8]"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((pub) => (
            <article
              key={pub.slug}
              className="group rounded-sm border border-[#E4E7E0] bg-[#FFFFFF] p-6 transition-colors hover:border-[#CBD1C7]"
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <IllustrativeBadge status={pub.status} />
                    <span className="font-mono text-xs text-[#3D8B50]">
                      {pub.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#4B5751]">
                      <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {pub.geographicScope}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#6E7872]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {pub.publicationDate}
                    </span>
                  </div>

                  <h2 className="mt-3 font-heading text-2xl font-semibold text-[#121A15] transition-colors group-hover:text-[#1F7A3D]">
                    <Link href={`/research/${pub.slug}`}>{pub.title}</Link>
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-[#4B5751]">
                    {pub.shortDescription}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#E4E7E0] bg-[#FBFBF8] px-2.5 py-1 font-mono text-[11px] text-[#4B5751]">
                    <FileText className="h-3.5 w-3.5 text-[#3D8B50]" aria-hidden="true" />
                    {pub.version}
                  </span>
                  <Link
                    href={`/research/${pub.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F7A3D] hover:underline"
                  >
                    Read publication
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
