"use client";

import { useState } from "react";
import { QuickDisclosure, QuickLink, QuickSection } from "@/components/homepage/QuickReadPrimitives";
import { SUBSTACK_URL } from "@/lib/constants";
import type { SubstackPost } from "@/lib/substack-feed";

export default function SubstackSection({ initialPosts = [] }: { initialPosts?: SubstackPost[] }) {
  const [posts, setPosts] = useState(initialPosts);
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");

  async function refresh() {
    if (state === "loading") return;
    setState("loading");
    try {
      const result = await fetch("/api/substack");
      if (!result.ok) throw new Error("Feed unavailable");
      setPosts(await result.json());
      setState("idle");
    } catch {
      setState("failed");
    }
  }

  return (
    <QuickSection id="newsletter" title="AI Digest" split>
      <QuickDisclosure label="Read recent issues">
        {posts.length ? (
          <ul className="quick-news-list" aria-label="Recent issues">
            {posts.map(({ link, title }) => <li key={link}><QuickLink href={link}>{title}</QuickLink></li>)}
          </ul>
        ) : (
          <>
            <p className="quick-feed-state" role="status">
              {state === "loading" ? "Checking for recent issues…" : state === "failed" ? "The feed didn’t load. Read the archive or try again." : "No recent issues to show here. Read the archive instead."}
            </p>
            <button type="button" className="quick-link quick-retry" disabled={state === "loading"} onClick={refresh}>Refresh recent issues</button>
          </>
        )}
        <QuickLink href="/blog">Browse the writing archive</QuickLink>
      </QuickDisclosure>
      <QuickLink href={`${SUBSTACK_URL}/subscribe`}>Subscribe on Substack</QuickLink>
    </QuickSection>
  );
}
