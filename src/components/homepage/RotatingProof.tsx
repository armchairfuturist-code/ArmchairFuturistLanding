"use client";

import { useEffect, useState } from "react";
import { ClientAvatar } from "@/components/ui/ClientAvatar";
import { QuickLink } from "./QuickReadPrimitives";
import type { Testimonial } from "@/content/testimonials";

export type ProofStory = {
  client: Testimonial;
  headline: string;
  summary: string;
  excerpt: string;
};

export function ProofArticle({ client, headline, summary, excerpt }: ProofStory) {
  return (
    <article className="quick-proof-item">
      <h3>{headline}</h3>
      <p>{summary}</p>
      <blockquote><p>“{excerpt}”</p></blockquote>
      <footer className="quick-proof-byline">
        <ClientAvatar client={client} size={40} />
        <span><strong className="quick-proof-name">{client.name}</strong>{client.title ? `, ${client.title}` : ""}</span>
        <QuickLink href={`/testimonials#${client.slug}`}>Read the full review</QuickLink>
      </footer>
    </article>
  );
}

/** Second story rotates daily; Manny stays pinned above it. */
export function RotatingProof({ stories }: { stories: ProofStory[] }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const now = new Date();
    const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
    setIndex(day % stories.length);
  }, [stories.length]);
  const story = stories[index];
  return story ? <ProofArticle {...story} /> : null;
}
