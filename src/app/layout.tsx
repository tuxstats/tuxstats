import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Hind_Siliguri, Caveat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali"],
  weight: ["500", "600"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tuxstats.org"),
  title: {
    default: "TuxStats — Linux & Open-Source Research",
    template: "%s | TuxStats",
  },
  description:
    "Independent research, statistics and insights into Linux usage, open-source adoption and the communities shaping the ecosystem.",
  keywords: [
    "Linux research",
    "open-source statistics",
    "Linux adoption",
    "Bangladesh Linux survey",
    "distribution trends",
    "desktop environment analytics",
    "TuxStats",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "TuxStats",
    title: "TuxStats — Linux & Open-Source Research",
    description:
      "Independent research, statistics and insights into Linux usage, open-source adoption and the communities shaping the ecosystem.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TuxStats — Linux & Open-Source Research",
    description:
      "Independent research, statistics and insights into Linux usage, open-source adoption and the communities shaping the ecosystem.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ResearchOrganization",
    name: "TuxStats",
    description:
      "Independent Linux and Open-Source Research Initiative founded in Bangladesh with a global research and community vision.",
    foundingLocation: {
      "@type": "Country",
      name: "Bangladesh",
    },
    knowsAbout: [
      "Linux adoption",
      "Open-source software ecosystem",
      "Linux distribution statistics",
      "Desktop environments",
    ],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${hindSiliguri.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#FBFBF8] text-[#121A15]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-[#1F7A3D] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#FBFBF8]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
