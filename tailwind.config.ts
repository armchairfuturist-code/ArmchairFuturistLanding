import type { Config } from "tailwindcss";

// Tailwind replaces <alpha-value> for standard and /opacity utilities.
const token = (name: string) => `color-mix(in srgb, var(--${name}) calc(<alpha-value> * 100%), transparent)`;

export default {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // Compile every `hover:` / `group-hover:` variant inside
  // `@media (hover: hover) and (pointer: fine)`. A tap on a touch screen
  // fires :hover and never fires :hover-out, so card lifts and image zooms
  // otherwise stick after the user has already scrolled past.
  // `focus-visible:` is unaffected — keyboard focus still shows every state.
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
    // Default Tailwind lineClamp scale stops at 6; featured testimonial cap = 7 lines.
    lineClamp: { 7: "7" },
      // `transition-colors` on 108 elements was compiling Tailwind's default
      // cubic-bezier(0.4, 0, 0.2, 1) — symmetric and soft, which is what made
      // the whole site read flat. Swap the default for the strong ease-out so
      // every un-styled colour transition decelerates like the hero does.
      // Keep in step with --ease-out in globals.css and src/lib/easing.ts.
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.23, 1, 0.32, 1)",
        "out-expo": "cubic-bezier(0.23, 1, 0.32, 1)",
        "in-out-expo": "cubic-bezier(0.77, 0, 0.175, 1)",
      },
      fontFamily: {
        display: ["var(--lc-font-sans)"],
        sans: ["var(--lc-font-sans)"],
        heading: ["var(--lc-font-sans)"],
        body: ["var(--lc-font-sans)"],
        ui: ["var(--lc-font-mono)"],
        mono: ["var(--lc-font-mono)"],
      },
      fontWeight: { light: "300", normal: "300", medium: "400", semibold: "500", bold: "600" },
      letterSpacing: {
        // HP button signature: uppercase +0.7px tracking
        "hp-button": "0.7px",
        "hp-button-sm": "0.126px",
        "hp-flat": "0",
      },
      // Display type scale. Three steps, named, with the line-height baked
      // in so a heading cannot pick a size without picking a leading — the
      // two drifted apart independently before and produced four different
      // H2 leadings for the same visual size.
      //
      //   display-lg  60px / 0.98  the four "moment" sections
      //   display     44px / 1.05  the default for the other seven
      //   display-sm  36px / 1.05  quieter utility sections
      //
      // A 15-section marketing page needs more range than a dashboard, so
      // this is deliberately not flattened to a 32/24/18 utility scale.
      fontSize: {
        "display-lg": ["clamp(2.25rem, 4.8vw, 3.9375rem)", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
        display: ["clamp(1.875rem, 3.8vw, 3.375rem)", { lineHeight: "1.1", letterSpacing: "-0.03em" }],
        "display-sm": ["clamp(1.5rem, 2.8vw, 2.25rem)", { lineHeight: "1.12", letterSpacing: "-0.025em" }],
        xs: ["1rem", { lineHeight: "1.4" }],
        sm: ["1rem", { lineHeight: "1.45" }],
      },
      colors: {
        // LangChain-inspired palette aliases mapped to CSS tokens.
        "hp-electric": token("lc-azure-aa"),
        "hp-bright": token("lc-sky"),
        "hp-deep": token("lc-navy"),
        "hp-soft": token("lc-tint-light"),
        "sky-action": token("lc-primary"),
        "sky-hover": token("lc-primary-hover"),
        "on-dark-link": token("lc-sky"),
        "lc-canvas": token("lc-canvas"),
        "lc-alt": token("lc-canvas-alt"),
        "lc-navy": token("lc-navy"),
        "lc-slate": token("lc-slate"),
        "lc-light": token("lc-light"),
        "lc-ink": token("lc-ink"),
        "lc-sky": token("lc-sky"),
        "lc-azure": token("lc-azure-aa"),
        "lc-stroke": token("lc-stroke-sky"),
        ink: token("lc-canvas"),
        "ink-deep": token("lc-canvas"),
        "ink-soft": token("lc-slate-muted"),
        canvas: token("lc-light"),
        cloud: token("lc-white"),
        fog: token("lc-divider-light"),
        steel: token("lc-hairline-light"),
        graphite: token("lc-slate-muted"),
        charcoal: token("lc-slate-muted"),
        hairline: token("lc-divider-light"),
        "hairline-strong": token("lc-hairline-light"),

        // Accent library (reserved)
        "bloom-coral": "oklch(68.5% 0.217 12.6)", // #ff5050 — Sale urgency
        "bloom-rose": "oklch(89.9% 0.044 16.5)", // #f9d4d2 — Soft coral
        "bloom-deep": "oklch(43.4% 0.183 27.5)", // #b3262b — Error, destructive
        "bloom-wine": "oklch(22.2% 0.108 18.4)", // #5a1313 — Error text
        "storm-mist": "oklch(80.3% 0.047 213.2)", // #8ebdce — Cool photo frame
        "storm-sea": "oklch(71.4% 0.055 220.5)", // #7fadbe — Cool photo frame
        "storm-deep": "oklch(46.2% 0.062 224.3)", // #356373 — Cool photo frame

        // Semantic surfaces (HP paper = off-white soft section background)
        paper: token("lc-light"),

        // Shadcn/ui CSS variable colors
        background: token("background"),
        foreground: token("foreground"),
        "hero-title-1": "hsl(var(--hero-title-color-1))",
        "hero-title-2": "hsl(var(--hero-title-color-2))",
        card: {
          DEFAULT: token("card"),
          foreground: token("card-foreground"),
        },
        popover: {
          DEFAULT: token("popover"),
          foreground: token("popover-foreground"),
        },
        primary: {
          DEFAULT: token("primary"),
          foreground: token("primary-foreground"),
        },
        secondary: {
          DEFAULT: token("secondary"),
          foreground: token("secondary-foreground"),
        },
        sectionBlue: "hsl(var(--section-blue-background))",
        muted: {
          DEFAULT: token("muted"),
          foreground: token("muted-foreground"),
        },
        accent: {
          DEFAULT: token("accent"),
          foreground: token("accent-foreground"),
        },
        destructive: {
          DEFAULT: token("destructive"),
          foreground: token("destructive-foreground"),
        },
        border: token("border"),
        input: token("input"),
        ring: token("ring"),
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        // HP radius system — two anchors: 4px on buttons/inputs, 16px on cards/photos
        "hp-xs": "4px",
        "hp-sm": "6.75px",
        "hp-md": "6.75px",
        "hp-lg": "13.5px",
        "hp-xl": "18px",
        "hp-pill": "9999px", // category tabs
        "hp-full": "9999px", // avatars
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        none: "0",
        square: "0",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-100% - var(--gap)))" },
        },
        "marquee-vertical": {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(calc(-100% - var(--gap)))" },
        },
        "underline-in": {
          from: { transform: "scaleX(0)", "transform-origin": "0 50%" },
          to: { transform: "scaleX(1)", "transform-origin": "0 50%" },
        },
        "underline-out": {
          from: { transform: "scaleX(1)", "transform-origin": "0 50%" },
          to: { transform: "scaleX(0)", "transform-origin": "100% 50%" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        marquee: "marquee var(--duration, 25s) linear infinite",
        "marquee-vertical":
          "marquee-vertical var(--duration, 25s) linear infinite",
        "underline-in":
          "underline-in 0.6s cubic-bezier(0.85, 0, 0.15, 1) forwards",
        "underline-out":
          "underline-out 0.6s cubic-bezier(0.85, 0, 0.15, 1) forwards",
        "fade-up": "fade-up 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
