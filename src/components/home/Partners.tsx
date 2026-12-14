import React from "react";

// ponytail: placeholder logos, replace the SVGs in public/partners/ with the real ones
const PARTNERS = [
  { name: "TPC", logo: "/partners/tpc.svg" },
  { name: "Daffodil International University", logo: "/partners/daffodil.svg" },
  { name: "Linux Bangla", logo: "/partners/linux-bangla.svg" },
];

export function Partners() {
  // Repeated so the strip loops without a gap; the copy is hidden from screen readers.
  const row = [...PARTNERS, ...PARTNERS, ...PARTNERS];

  return (
    <section aria-labelledby="partners-heading" className="border-y border-[#E4E7E0] bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="partners-heading" className="text-center text-sm text-[#6E7872]">
          Working with
        </h2>
        <div className="mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <ul className="animate-marquee flex w-max gap-16">
            {[...row, ...row].map((p, i) => (
              <li key={i} aria-hidden={i >= PARTNERS.length || undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.logo}
                  alt={p.name}
                  width={180}
                  height={48}
                  className="h-10 w-auto opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
