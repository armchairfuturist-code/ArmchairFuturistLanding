import type { Metadata } from "next";
import { HomepageComposition } from "@/components/homepage/HomepageComposition";

const pageDescription =
  "AI coaching and implementation for small business owners, executives, and entrepreneurs who want agent workflows they own, starting with one real task and keeping control of the accounts, data, and decisions.";
const pageImage = { url: "/og-card.png", width: 1200, height: 630, alt: "Your Last AI Consultant | The Armchair Futurist" } as const;

export const metadata: Metadata = {
  description: pageDescription,
  openGraph: {
    title: "Your Last AI Consultant.",
    description: pageDescription,
    url: "/",
    siteName: "The Armchair Futurist",
    locale: "en_US",
    type: "website",
    images: [pageImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Last AI Consultant.",
    description: pageDescription,
    images: [pageImage],
  },
};

export default function Home() {
  return (
    <main id="main-content" className="quick-read" tabIndex={-1}>
      <HomepageComposition />
    </main>
  );
}
