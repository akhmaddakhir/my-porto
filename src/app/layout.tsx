import type { Metadata } from "next";
import {
  Caveat,
  Geist,
  Geist_Mono,
  Gloria_Hallelujah,
  Instrument_Serif,
  Newsreader,
  Patrick_Hand,
} from "next/font/google";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { getSiteUrl } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
});

const patrickHand = Patrick_Hand({
  weight: "400",
  variable: "--font-hand",
  subsets: ["latin"],
});

const gloriaHallelujah = Gloria_Hallelujah({
  weight: "400",
  variable: "--font-marker",
  subsets: ["latin"],
});

const caveat = Caveat({
  weight: ["600", "700"],
  variable: "--font-signature",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  subsets: ["latin"],
});

const SITE_TITLE =
  "Akhmad Daqiqul Mu'akhkhir (Akhmad Dakhir) | Mobile App Developer";
const SITE_DESCRIPTION =
  "Portfolio of Akhmad Daqiqul Mu'akhkhir (Akhmad Dakhir) — Mobile App Developer building fast, thoughtful, and easy-to-use mobile and web apps.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "_lzjm-5M_vKtuGepaklm-9rqXrfSex0is2DtG48JKRY",
  },
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Akhmad Daqiqul Mu'akhkhir",
    "Akhmad Daqiqul",
    "Daqiqul Mu'akhkhir",
    "Akhmad Dakhir",
    "Dakhir",
    "Muakhkhir",
    "Muakhir",
    "Mobile App Developer",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Akhmad Dakhir",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Akhmad Daqiqul Mu'akhkhir",
  alternateName: [
    "Akhmad Dakhir",
    "Akhmad Daqiqul",
    "Daqiqul Mu'akhkhir",
    "Dakhir",
    "Muakhkhir",
    "Muakhir",
  ],
  jobTitle: "Mobile App Developer",
  email: "mailto:akhmaddaqiqulm@gmail.com",
  sameAs: [
    "https://github.com/akhmaddakhir",
    "https://linkedin.com/in/akhmad-daqiqul",
    "https://instagram.com/dakirkurkirkur",
    "https://grafikarsa.com/akhmaddakhir",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} ${patrickHand.variable} ${gloriaHallelujah.variable} ${caveat.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
