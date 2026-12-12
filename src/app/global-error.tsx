"use client";

import { useEffect } from "react";

/**
 * The crash page. global-error replaces the root layout, so it styles
 * itself inline: no external chunk can be assumed to have loaded. The
 * tokens are the site's own ink, canvas, graphite and Electric Blue.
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
    <html lang="en">
      <head>
        <title>This page did not load | The Armchair Futurist</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex" />
      </head>
      <body>
        <style>{`
          :root {
            --ink: #1a1a1a;
            --bg: #ffffff;
            --muted: #636363;
            --accent: #024ad8;
            --accent-deep: #0e3191;
          }
          body {
            margin: 0;
            background: var(--bg);
            color: var(--ink);
            font-family: ui-sans-serif, system-ui, sans-serif;
            font-size: 18px;
            line-height: 1.5;
          }
          main { max-width: 40rem; margin: 0 auto; padding: 96px 24px 64px; }
          h1 { font-size: 32px; line-height: 1.15; margin: 0 0 16px; }
          p { margin: 0 0 24px; color: var(--muted); }
          button {
            font: inherit;
            font-size: 16px;
            background: var(--accent);
            color: var(--bg);
            border: none;
            border-radius: 12px;
            padding: 12px 24px;
            min-height: 44px;
            cursor: pointer;
          }
          button:hover { background: var(--accent-deep); }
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
