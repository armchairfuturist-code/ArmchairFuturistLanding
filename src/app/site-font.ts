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
});
