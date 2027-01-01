import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * The page grid. One gutter (16px, 24px from md), four measures.
 * Replaces hand-rolled `container mx-auto px-4 md:px-6 max-w-*` strings;
 * class output is identical to the strings it replaces. See STYLEBOOK.md.
 */
const MEASURES = {
  prose: "max-w-3xl",
  wide: "max-w-4xl",
  section: "max-w-6xl",
  full: "max-w-screen-2xl",
} as const;

export function Container({
  measure = "prose",
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { measure?: keyof typeof MEASURES }) {
  return (
    <div
      className={cn("container mx-auto px-4 md:px-6", MEASURES[measure], className)}
      {...props}
    />
  );
}

/** Mono micro-label above a heading. One size, one colour, no uppercase. */
export function Eyebrow({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn("text-xs text-muted-foreground font-mono", className)}
      {...props}
    />
  );
}
