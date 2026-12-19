import React from "react";

const PARTNERS = [
  { name: "The Penguins Club", short: "TPC", logo: "/partners/tpc.png" },
  { name: "Daffodil International University", short: "Daffodil Int'l Univ.", logo: "/partners/daffodil.svg" },
  { name: "Ubuntu Bangladesh", short: "Ubuntu Bangladesh", logo: "/partners/ubuntu-bd.svg" },
  { name: "FOSS Bangladesh", short: "FOSS Bangladesh", logo: "/partners/foss-bd.jpg" },
  { name: "BdOSN", short: "BdOSN", logo: "/partners/bdosn.png" },
];

export function Partners() {
  // Repeated so the strip loops without a gap; duplicates are hidden from screen readers.
  const row = [...PARTNERS, ...PARTNERS, ...PARTNERS];

  return (
    <section
      aria-labelledby="partners-heading"
      className="border-y border-[#E4E7E0] bg-white py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="partners-heading"
          className="text-center font-mono text-xs tracking-wider text-[#6E7872] uppercase"
        >
          Bangladesh Linux &amp; Open-Source Communities
        </h2>
        <div className="mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <ul className="animate-marquee flex w-max items-center gap-12">
            {row.map((p, i) => (
              <li
                key={`${p.name}-${i}`}
                aria-hidden={i >= PARTNERS.length || undefined}
                className="group flex items-center gap-3 opacity-80 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.logo}
                  alt={p.name}
                  width={40}
                  height={40}
                  className="h-9 w-9 rounded-md object-contain"
                />
                <span className="font-heading text-sm font-semibold tracking-tight text-[#121A15] whitespace-nowrap">
                  {p.short}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
