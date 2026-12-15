import localFont from "next/font/local";

// Two open-license faces matching the LangChain schema:
// Albert Sans (200–600) for display & prose, JetBrains Mono (400–500) for UI controls & labels.
export const albertSans = localFont({
  src: "./fonts/AlbertSans-Latin.woff2",
  variable: "--font-sans-display",
  weight: "200 600",
  display: "swap",
});

export const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono-Latin.woff2",
  variable: "--font-ui-mono",
  weight: "400 500",
  display: "swap",
  // Controls/labels only: do not preload 31 KB on first paint. The font
  // still loads on first use with swap fallback.
  preload: false,
});
