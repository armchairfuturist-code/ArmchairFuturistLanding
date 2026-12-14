import localFont from "next/font/local";

// One self-hosted variable file for the full site, including the hero.
export const googleSansFlex = localFont({
  src: "./fonts/GoogleSansFlex-Latin.woff2",
  variable: "--font-gemini",
  weight: "300 700",
  display: "swap",
});
