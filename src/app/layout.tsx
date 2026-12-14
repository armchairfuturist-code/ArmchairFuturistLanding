import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import ErrorBoundary from "@/components/ErrorBoundary";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { MotionProvider } from "@/components/ui/MotionProvider";
import StructuredData from "@/components/seo/StructuredData";
import TrackingPixels from "@/components/analytics/TrackingPixels";
import "./globals.css";
import "./workbench.css";


// Self-hosted woff2 files, zero font network calls at build time and runtime
// (the next/font/google fetch flaked intermittently in CI; this removes it).
// Space Grotesk = display, Manrope = body/UI and small labels: two families.
const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.woff2",
  variable: "--font-display",
  display: "swap",
  preload: false,
});
const manrope = localFont({
  src: "./fonts/Manrope-Variable.woff2",
  variable: "--font-body",
  display: "swap",
  preload: false,
});

const siteUrl = "https://thearmchairfuturist.com";

const title = "The Armchair Futurist | AI literacy & implementation";
const description =
  "Alex Myers, consultant in AI Technical Literacy and Workflow Strategy. 40+ AI systems deployed. One-to-one AI coaching, small-team training, and workflows you can run without me.";

// The preview keeps the brand promise. The on-page headline asks for a task.
const ogTitle = "Your Last AI Consultant.";
const ogDescription =
  "Bring me the work AI gets wrong. AI coaching, small-team training, and workflows you own.";
const ogImage = {
  url: "/og-card.png",
  width: 1200,
  height: 630,
  alt: "Your Last AI Consultant | The Armchair Futurist",
} as const;

export const viewport: Viewport = { themeColor: "#f7f5ed" };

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
    <html lang="en" className={`${spaceGrotesk.variable} ${manrope.variable}`}>
      <body>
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
          <MotionProvider>
            <StructuredData />
            <TrackingPixels />
            <a href="#main-content" className="af-skip af-shell">Skip to content</a>
            <Header />
            {children}
            <Footer />
          </MotionProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
