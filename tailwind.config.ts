import type { Config } from "tailwindcss";

const color = (name: string) => `hsl(var(--color-${name}) / <alpha-value>)`;

/** Colors, type, radius and shadow replace Tailwind's defaults, so only tokens can be used. */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      canvas: color("canvas"),
      surface: { DEFAULT: color("surface"), muted: color("surface-muted") },
      ink: { DEFAULT: color("ink"), muted: color("ink-muted") },
      line: { DEFAULT: color("line"), strong: color("line-strong") },
      accent: { DEFAULT: color("accent"), strong: color("accent-strong"), soft: color("accent-soft") },
      "on-accent": color("on-accent"),
    },
    fontFamily: {
      sans: ["var(--font-sans)"],
      mono: ["var(--font-mono)"],
    },
    fontSize: {
      label: ["var(--text-label)", { lineHeight: "var(--leading-label)" }],
      small: ["var(--text-small)", { lineHeight: "var(--leading-small)" }],
      body: ["var(--text-body)", { lineHeight: "var(--leading-body)" }],
      lead: ["var(--text-lead)", { lineHeight: "var(--leading-lead)" }],
      heading: ["var(--text-heading)", { lineHeight: "var(--leading-heading)", letterSpacing: "var(--tracking-heading)" }],
      title: ["var(--text-title)", { lineHeight: "var(--leading-title)", letterSpacing: "var(--tracking-title)" }],
      display: ["var(--text-display)", { lineHeight: "var(--leading-display)", letterSpacing: "var(--tracking-display)" }],
    },
    borderRadius: {
      none: "0",
      card: "var(--radius-card)",
      media: "var(--radius-media)",
      pill: "var(--radius-pill)",
    },
    boxShadow: {
      none: "none",
      card: "var(--shadow-card)",
      raised: "var(--shadow-raised)",
    },
    extend: {
      spacing: {
        gutter: "var(--space-gutter)",
        section: "var(--space-section)",
        control: "var(--size-control)",
      },
      maxWidth: { page: "var(--size-page)", prose: "var(--size-prose)" },
      letterSpacing: { label: "var(--tracking-label)" },
      scale: { press: "var(--scale-press)" },
      translate: { lift: "var(--lift-card)" },
      transitionDuration: { fast: "var(--duration-fast)", base: "var(--duration-base)" },
      transitionTimingFunction: { out: "var(--ease-out)" },
      aspectRatio: { cover: "var(--ratio-cover)" },
    },
  },
  plugins: [],
} satisfies Config;
