"use client";

/**
 * TextReveal — adapted from beUI (https://beui.dev/components/motion/text-animation/reveal).
 * Words or letters slide up into place with a spring and soft blur.
 *
 * Accessibility/SEO: the full text is in the DOM (server-rendered) and exposed
 * once via aria-label on the root; animated units are aria-hidden. With
 * prefers-reduced-motion the text renders static and fully visible.
 */

import type { ElementType } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface TextRevealProps {
  /** Text to reveal. Pass an array to put each string on its own line. */
  text: string | string[];
  /** Element to render as the root. Default: "span" */
  as?: ElementType;
  className?: string;
  /** Animate word by word or character by character. Default: "word" */
  split?: "word" | "char";
  /** Delay between each word or character, in seconds. Default: 0.09 */
  stagger?: number;
  /** Delay before the first word or character, in seconds. Default: 0 */
  delay?: number;
  /** Starting blur of each unit, in pixels. Default: 12 */
  blur?: number;
  /** How far below each unit starts. Default: "40%" */
  yOffset?: string | number;
  /** Overrides the rise spring. */
  spring?: { stiffness?: number; damping?: number; mass?: number };
  /** With whileInView, plays only the first time. Default: true */
  once?: boolean;
  /** Waits until the text scrolls into view. Default: false */
  whileInView?: boolean;
}

export function TextReveal({
  text,
  as: Tag = "span",
  className,
  split = "word",
  stagger = 0.09,
  delay = 0,
  blur = 12,
  yOffset = "40%",
  spring = { stiffness: 140, damping: 26, mass: 1.2 },
  once = true,
  whileInView = false,
}: TextRevealProps) {
  const reduce = useReducedMotion();
  const lines = Array.isArray(text) ? text : [text];
  const fullText = lines.join(" ");

  if (reduce) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  let unitIndex = 0;

  return (
    <Tag className={cn(className)} aria-label={fullText}>
      {lines.map((line, lineIdx) => {
        const units =
          split === "char" ? Array.from(line) : line.split(/\s+/).filter(Boolean);
        return (
          <span key={lineIdx} className="block" aria-hidden="true">
            {units.map((unit, i) => {
              const idx = unitIndex++;
              return (
                <motion.span
                  key={i}
                  className="inline-block will-change-transform"
                  initial={{ opacity: 0, y: yOffset, filter: `blur(${blur}px)` }}
                  {...(whileInView
                    ? { whileInView: { opacity: 1, y: 0, filter: "blur(0px)" } }
                    : { animate: { opacity: 1, y: 0, filter: "blur(0px)" } })}
                  viewport={whileInView ? { once } : undefined}
                  transition={{
                    type: "spring",
                    ...spring,
                    delay: delay + idx * stagger,
                  }}
                >
                  {unit}
                  {split === "word" && i < units.length - 1 ? "\u00A0" : null}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
