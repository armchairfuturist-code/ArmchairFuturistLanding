"use client";

import { EASE_OUT } from "@/lib/easing";
import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, RotateCcw } from "lucide-react";
import { format } from "date-fns";
import { motion } from "motion/react";
import { SUBSTACK_URL } from "@/lib/constants";
import type { SubstackPost } from "@/lib/substack-feed";

interface SubstackSectionProps {
  initialPosts?: SubstackPost[];
}

export default function SubstackSection({
  initialPosts = [],
}: SubstackSectionProps) {
  const [posts, setPosts] = useState<SubstackPost[]>(initialPosts);
  const [loading, setLoading] = useState(initialPosts.length === 0);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (attempt === 0 && initialPosts.length > 0) return;
    let cancelled = false;
    const fetchPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/substack");
        if (!response.ok) throw new Error("Failed to fetch feed");
        const data = await response.json();
        if (!cancelled) setPosts(data);
      } catch (err) {
        if (!cancelled) setError("Unable to load latest articles");
        console.error(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchPosts();
    return () => {
      cancelled = true;
    };
  }, [attempt, initialPosts.length]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  const formatDate = (dateStr: string) => {
    try {
      return format(new Date(dateStr), "MMM d, yyyy");
    } catch {
      return "";
    }
  };

  return (
    <section className="py-20 md:py-28 bg-canvas text-ink scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.28, ease: EASE_OUT }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-display-sm font-light text-ink mb-3">
            Signal, not hype
          </h2>
          <p className="text-charcoal max-w-xl mx-auto text-base leading-relaxed">
            I write about how AI behaves inside a working
            business, with the receipts.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.24, delay: 0.08 }}
          className="flex justify-center mb-14"
        >
          <Button asChild size="lg" className="gap-2">
            <a href={`${SUBSTACK_URL}/subscribe`} target="_blank" rel="noopener noreferrer">
              Subscribe for Free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.28, delay: 0.12 }}
        >
          <h3 className="text-xl font-normal font-heading text-ink mb-6 leading-snug">Recent Issues</h3>

          {loading && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite" aria-busy="true">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="lc-card-frame overflow-hidden">
                  <div className="relative h-36 w-full bg-hp-soft/40 animate-pulse" />
                  <div className="p-4 space-y-2">
                    <div className="h-3 w-24 bg-hp-soft/40 animate-pulse rounded" />
                    <div className="h-4 w-full bg-hp-soft/40 animate-pulse rounded" />
                    <div className="h-4 w-3/4 bg-hp-soft/40 animate-pulse rounded" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {error && (
            <div className="type-card lc-card-frame flex flex-col items-start gap-3 p-6">
              <p className="text-charcoal text-base">{error}. The writing archive is still available.</p>
              <Button variant="outline" size="sm" onClick={retry} className="gap-2">
                <RotateCcw className="h-3 w-3" />
                Retry
              </Button>
            </div>
          )}

          {!loading && !error && posts.length === 0 && (
            <div className="type-card lc-card-frame p-8 text-center">
              <p className="text-charcoal text-base">No recent issues to show here. Browse the writing archive instead.</p>
            </div>
          )}

          {!loading && !error && posts.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <motion.div
                  key={post.link}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.24, delay: index * 0.05 }}
                >
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-card lc-card-frame block group transition-colors duration-150 ease-out hover:border-hp-electric overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hp-electric"
                  >
                    <div className="relative h-36 w-full bg-hp-soft/30 overflow-hidden">
                      {post.imageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={post.imageUrl}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover outline outline-1 -outline-offset-1 outline-ink/10 transition-transform duration-200 group-hover:scale-[1.04]"
                        />
                      ) : null}
                    </div>
                    <div className="p-5">
                      <p className="font-mono text-base text-graphite mb-2">
                        {formatDate(post.pubDate)}
                      </p>
                      <h4 className="font-normal text-lg leading-snug text-ink group-hover:text-hp-electric transition-colors line-clamp-2">
                        {post.title}
                      </h4>
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>
          )}
          <div className="mt-8 flex justify-center">
            <Button asChild variant="outline" size="sm" className="min-h-[44px]">
              <a href="/blog">
                Browse the writing archive
                <ArrowRight className="ml-2 h-3 w-3" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
