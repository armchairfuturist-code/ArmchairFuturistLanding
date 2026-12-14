"use client";

import { useEffect } from "react";
import { albertSans, jetbrainsMono } from "./site-font";
import "./gemini-theme.css";

/**
 * The crash page. global-error replaces the root layout, so it styles
 * itself inline: no external chunk can be assumed to have loaded. The
 * palette has fallbacks if the shared stylesheet did not load.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" className={`${albertSans.variable} ${jetbrainsMono.variable}`}>
      <head>
        <title>This page did not load | The Armchair Futurist</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex" />
      </head>
      <body>
        <style>{`
          :root {
            --ink: var(--lc-ink, #cce9ff);
            --bg: var(--lc-canvas, #030710);
            --muted: var(--lc-ink-muted, #9a9c9f);
            --accent: var(--lc-sky, #7fc8ff);
            --action: var(--lc-primary, #e5f4ff);
          }
          body {
            margin: 0;
            background: var(--bg);
            color: var(--ink);
            font-family: var(--lc-font-sans, system-ui, sans-serif);
            font-size: 18px;
            line-height: 1.5;
          }
          main { max-width: 40rem; margin: 0 auto; padding: 96px 24px 64px; }
          h1 { font-size: 32px; line-height: 1.15; margin: 0 0 16px; }
          p { margin: 0 0 24px; color: var(--muted); }
          button {
            font: inherit;
            font-size: 16px;
            background: var(--action);
            color: var(--bg);
            border: none;
            border-radius: 6.75px;
            padding: 12px 24px;
            min-height: 44px;
            cursor: pointer;
          }
          @media (hover: hover) { button:hover { background: var(--lc-primary-hover, var(--action)); } }
          button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
          a { color: var(--accent); }
          a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
          @media (prefers-reduced-motion: reduce) {
            * { animation: none !important; transition: none !important; }
          }
        `}</style>
        <main>
          <h1>This page did not load.</h1>
          <p>
            The site broke on its side, not yours. Nothing you typed was
            lost.
          </p>
          <button onClick={() => reset()}>Load the page again</button>
          <p>
            <a href="/">Go to the homepage</a>
          </p>
        </main>
      </body>
    </html>
  );
}
