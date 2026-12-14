import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "TuxStats privacy-first research policy: minimal data collection, zero invasive telemetry, and strict participant anonymisation.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="border-b border-[#E4E7E0] pb-8">
        <p className="font-mono text-xs tracking-widest text-[#1F7A3D] uppercase">
          Data Ethics &amp; Participant Protection
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#121A15]">
          Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs text-[#4B5751]">
          Policy Version 1.0 • Effective 2026
        </p>
      </header>

      <div className="mt-10 space-y-8 text-base leading-relaxed text-[#4B5751]">
        <section>
          <h2 className="font-heading text-xl font-semibold text-[#121A15]">
            1. Research Minimalism
          </h2>
          <p className="mt-2">
            TuxStats is committed to collecting only the minimum data required to
            answer documented research questions. We do not sell, rent, or
            monetise participant responses or website visitor data.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-[#121A15]">
            2. Survey Participant Anonymity
          </h2>
          <p className="mt-2">
            Primary surveys such as the Bangladesh Linux User Survey are designed
            to avoid collecting personally identifiable information (PII). Raw IP
            addresses, browser fingerprints, and hardware serial numbers are never
            included in public datasets.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-[#121A15]">
            3. Open Datasets &amp; Aggregation
          </h2>
          <p className="mt-2">
            Before any dataset is released publicly, free-text fields are reviewed
            and small-cell combinations that could inadvertently identify a
            participant are aggregated or suppressed.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-[#121A15]">
            4. Contact &amp; Collaboration Inquiries
          </h2>
          <p className="mt-2">
            Information submitted via the Collaborate form (such as name,
            institutional email, and proposal notes) is used solely to coordinate
            research partnerships and is never shared with third parties.
          </p>
        </section>
      </div>
    </div>
  );
}
