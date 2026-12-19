import React from "react";
import Image from "next/image";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const GALLERY_ITEMS = [
  {
    src: "/images/daffodil-auditorium-talk.jpg",
    alt: "Speaker presenting on Linux and open source to university students at Daffodil International University",
    caption: "University talk on Linux & open source — Dhaka",
    tag: "Campus Outreach",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/thinkpad-cachyos-desk.jpg",
    alt: "A ThinkPad running CachyOS on a desk beside testing hardware",
    caption: "Field hardware & distribution testing setup",
    tag: "Data Collection",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/images/community.svg",
    alt: "Illustration of community contributors collaborating with laptops at a workshop table",
    caption: "Community workshops & peer review sessions",
    tag: "Workshops",
    aspect: "aspect-[4/3]",
    isSvg: true,
  },
];

export function GallerySection() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-t border-[#E4E7E0] bg-[#F3F4EF]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E7E0] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#1F7A3D] uppercase">
              Field Notes &amp; Sessions
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-heading text-3xl font-semibold tracking-tight text-[#121A15] sm:text-4xl"
            >
              Gallery
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4B5751]">
            Moments from campus sessions, hardware testing desks, and local
            open-source gatherings across Bangladesh.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <FadeIn key={item.src} delay={idx * 0.08}>
              <figure className="group overflow-hidden rounded-xl border border-[#E4E7E0] bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className={`relative overflow-hidden rounded-lg bg-[#FBFBF8] ${item.aspect}`}>
                  {item.isSvg ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 768px) 32vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <figcaption className="flex items-baseline justify-between gap-3 px-1 pt-3 pb-1">
                  <span className="font-hand text-xl leading-tight text-[#121A15]">
                    {item.caption}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] tracking-wider text-[#1F7A3D] uppercase">
                    {item.tag}
                  </span>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
