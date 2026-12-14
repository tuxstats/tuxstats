import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Globe2, Calendar, Users, FileCheck2 } from "lucide-react";
import { RESEARCH_PUBLICATIONS } from "@/data/research";
import { IllustrativeBadge } from "@/components/ui/IllustrativeBadge";
import { DatasetDownloadButton } from "@/components/research/DatasetDownloadButton";

export function generateStaticParams() {
  return RESEARCH_PUBLICATIONS.map((pub) => ({ slug: pub.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pub = RESEARCH_PUBLICATIONS.find((p) => p.slug === slug);
  if (!pub) {
    return { title: "Publication Not Found" };
  }
  return {
    title: pub.title,
    description: pub.shortDescription,
  };
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pub = RESEARCH_PUBLICATIONS.find((p) => p.slug === slug);

  if (!pub) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/research"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#4B5751] hover:text-[#1F7A3D]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Research Library
      </Link>

      {/* Header */}
      <header className="mt-6 border-b border-[#E4E7E0] pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <IllustrativeBadge status={pub.status} />
          <span className="font-mono text-xs text-[#3D8B50]">{pub.category}</span>
          <span className="font-mono text-xs text-[#6E7872]">•</span>
          <span className="font-mono text-xs text-[#4B5751]">{pub.version}</span>
        </div>

        <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#121A15] sm:text-4xl">
          {pub.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[#4B5751]">
          {pub.shortDescription}
        </p>

        {/* Metadata Bar */}
        <dl className="mt-8 grid grid-cols-1 gap-4 rounded-sm border border-[#E4E7E0] bg-[#F3F4EF] p-5 sm:grid-cols-3">
          <div>
            <dt className="flex items-center gap-1.5 font-mono text-[11px] text-[#6E7872] uppercase">
              <Globe2 className="h-3.5 w-3.5 text-[#3D8B50]" aria-hidden="true" />
              Geographic Scope
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#121A15]">
              {pub.geographicScope}
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 font-mono text-[11px] text-[#6E7872] uppercase">
              <Users className="h-3.5 w-3.5 text-[#3D8B50]" aria-hidden="true" />
              Sample Size
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#121A15]">
              {pub.sampleSize}
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 font-mono text-[11px] text-[#6E7872] uppercase">
              <Calendar className="h-3.5 w-3.5 text-[#3D8B50]" aria-hidden="true" />
              Collection Period
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#121A15]">
              {pub.dataCollectionPeriod}
            </dd>
          </div>
        </dl>
      </header>

      {/* Main Content */}
      <div className="mt-10 space-y-10">
        <section aria-labelledby="abstract-heading">
          <h2
            id="abstract-heading"
            className="font-heading text-xl font-semibold text-[#121A15]"
          >
            Abstract
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5751]">
            {pub.abstract}
          </p>
        </section>

        <section aria-labelledby="questions-heading">
          <h2
            id="questions-heading"
            className="font-heading text-xl font-semibold text-[#121A15]"
          >
            Research Questions
          </h2>
          <ul className="mt-3 space-y-2.5">
            {pub.researchQuestions.map((q, i) => (
              <li
                key={i}
                className="flex gap-3 rounded-sm border border-[#E4E7E0] bg-[#FFFFFF] p-4 text-sm leading-relaxed text-[#4B5751]"
              >
                <span className="font-mono text-xs text-[#1F7A3D]">
                  RQ{i + 1}
                </span>
                <span>{q}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="methodology-heading">
          <h2
            id="methodology-heading"
            className="font-heading text-xl font-semibold text-[#121A15]"
          >
            Methodology
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5751]">
            {pub.methodology}
          </p>
        </section>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <section
            aria-labelledby="findings-heading"
            className="rounded-sm border border-[#E4E7E0] bg-[#F3F4EF] p-6"
          >
            <h2
              id="findings-heading"
              className="font-heading text-lg font-semibold text-[#121A15]"
            >
              Findings &amp; Status
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#4B5751]">
              {pub.findings.map((f, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="text-[#1F7A3D]">•</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="limitations-heading"
            className="rounded-sm border border-[#E4E7E0] bg-[#F3F4EF] p-6"
          >
            <h2
              id="limitations-heading"
              className="font-heading text-lg font-semibold text-[#121A15]"
            >
              Limitations &amp; Caveats
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#4B5751]">
              {pub.limitations.map((l, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="text-amber-600">!</span>
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Dataset Download */}
        <section
          aria-labelledby="dataset-heading"
          className="rounded-sm border border-[#E4E7E0] bg-[#FFFFFF] p-6"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2
                id="dataset-heading"
                className="flex items-center gap-2 font-heading text-lg font-semibold text-[#121A15]"
              >
                <FileCheck2 className="h-5 w-5 text-[#1F7A3D]" aria-hidden="true" />
                Dataset &amp; Schema Access
              </h2>
              <p className="mt-1 text-sm text-[#4B5751]">
                {pub.datasetAvailable
                  ? "Download the public sample JSON schema / illustrative structure for this study."
                  : "No public dataset has been released for this study yet."}
              </p>
            </div>
            {pub.datasetAvailable && pub.datasetFilename && pub.datasetSampleJson && (
              <DatasetDownloadButton
                filename={pub.datasetFilename}
                data={pub.datasetSampleJson}
              />
            )}
          </div>
        </section>

        {/* References */}
        <section aria-labelledby="references-heading" className="border-t border-[#E4E7E0] pt-8">
          <h2
            id="references-heading"
            className="font-heading text-lg font-semibold text-[#121A15]"
          >
            References &amp; Attribution
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-[#4B5751]">
            {pub.references.map((ref, i) => (
              <li key={i}>
                <span className="font-medium text-[#121A15]">{ref.label}:</span>{" "}
                {ref.note}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
