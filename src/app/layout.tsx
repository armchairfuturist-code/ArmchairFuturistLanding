import type { Metadata } from "next";
import localFont from "next/font/local";
import Head from "next/head";
import ErrorBoundary from "@/components/ErrorBoundary";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { MotionProvider } from "@/components/ui/MotionProvider";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ScrollToHash from "@/components/ui/ScrollToHash";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import StructuredData from "@/components/seo/StructuredData";
import TrackingPixels from "@/components/analytics/TrackingPixels";
import "./globals.css";


// Self-hosted woff2 files, zero font network calls at build time and runtime
// (the next/font/google fetch flaked intermittently in CI; this removes it).
// Space Grotesk = display, Manrope = body/UI and small labels: two families.
const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.woff2",
  variable: "--font-display",
  display: "swap",
});
const manrope = localFont({
  src: "./fonts/Manrope-Variable.woff2",
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://thearmchairfuturist.com";

const title = "The Armchair Futurist | AI literacy & implementation";
const description =
  "Alex Myers, consultant in AI Technical Literacy and Workflow Strategy. 40+ AI systems deployed. 1:1 coaching that makes you self-sufficient in 8–10 weeks.";

// The link preview leads with the hero, not the SEO title: a card that repeats
// the H1 reads as one idea, where a tagline under a different headline reads as
// two. The document title stays keyword-led for search.
const ogTitle = "Your Last AI Consultant.";
const ogDescription =
  "One-to-one AI coaching on your real work. You leave running systems you built yourself.";
const ogImage = {
  url: "/og-card.png",
  width: 1200,
  height: 630,
  alt: "Your Last AI Consultant | The Armchair Futurist",
} as const;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: ogTitle,
    description: ogDescription,
    url: "/",
    siteName: "The Armchair Futurist",
    locale: "en_US",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description: ogDescription,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Head>
        {/* Prefetch conversion routes to shave 300–600ms on navigation clicks */}
        <link rel="prefetch" href="/audit" />
      </Head>
      <html
        lang="en"
        className={`${spaceGrotesk.variable} ${manrope.variable}`}
      >
        <body>
        {/*
          Critical base rules, inlined so every page carries them: tabular
          numerals everywhere numbers appear, and one global reduced-motion
          backstop instead of per-component diligence. globals.css keeps the
          targeted blocks; this guarantees the baseline.
        */}
        <style>{`
          :root { font-variant-numeric: tabular-nums; }
          @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
              scroll-behavior: auto !important;
            }
          }
        `}</style>
        <ErrorBoundary>
          <SmoothScrollProvider>
            <MotionProvider>
              <StructuredData />
              <TrackingPixels />
              <ScrollProgress />
              <ScrollToHash />
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-hp-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:text-foreground focus:outline-none focus:ring-2 focus:ring-hp-electric focus:ring-offset-2"
              >
                Skip to content
              </a>
              <Header />
              {children}
              <Footer />
            </MotionProvider>
          </SmoothScrollProvider>
        </ErrorBoundary>
      </body>
    </html>
    </>
  );
}
