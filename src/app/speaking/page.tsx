import type { Metadata } from "next";
import SpeakingSection, { HostBio } from "@/components/sections/SpeakingSection";
import CommunityAnchor from "@/components/sections/CommunityAnchor";

const siteUrl = "https://thearmchairfuturist.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "AI Speaking, Roundtables & Workshops | Alex Myers",
  description:
    "I lead executive AI roundtables and workshops, and I host Braga AI Builders, a monthly in-person AI meetup in Braga, Portugal.",
  alternates: { canonical: "/speaking" },
  openGraph: {
    images: ['/og-card.png'],
    title: "Speaking & Community | The Armchair Futurist",
    description:
      "Book me for an executive AI roundtable or a hands-on workshop. I also host Braga AI Builders in Braga every month.",
    url: "/speaking",
    siteName: "The Armchair Futurist",
    type: "website",
  },
};

/** /speaking, stage work (moved off the homepage) + community anchor. */
export default function SpeakingPage() {
  return (
    <main id="main-content" className="flex flex-col">
      <SpeakingSection headingLevel="h1" />
      <div className="container mx-auto px-4 md:px-6 max-w-6xl pb-16 md:pb-20">
        <HostBio />
      </div>
      <CommunityAnchor />
    </main>
  );
}
