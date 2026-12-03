import type { Config } from "tailwindcss";

const color = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;

const text = (name: string, tracked = false) =>
  [`var(--text-${name})`, { lineHeight: `var(--leading-${name})`, ...(tracked && { letterSpacing: `var(--tracking-${name})` }) }] as [
    string,
    { lineHeight: string; letterSpacing?: string },
  ];

/** Colors, type, radius and shadow replace Tailwind's defaults, so only tokens can be used. */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      canvas: color("canvas"),
      hover: color("hover"),
      ink: { DEFAULT: color("ink"), muted: color("ink-muted") },
      line: color("line"),
      underline: color("underline"),
    },
    fontFamily: {
      sans: ["var(--font-sans)"],
      mono: ["var(--font-mono)"],
    },
    fontSize: {
      count: text("count"),
      meta: text("meta"),
      small: text("small"),
      body: text("body"),
      lead: text("lead"),
      item: text("item", true),
      brand: text("brand", true),
      title: text("title", true),
    },
    borderRadius: { none: "0" },
    boxShadow: { none: "none" },
    extend: {
      spacing: {
        gutter: "var(--space-gutter)",
        control: "var(--size-control)",
        header: "var(--size-header)",
        row: "var(--size-row)",
        thumb: "var(--size-thumb)",
        bar: "var(--size-bar)",
      },
      maxWidth: { page: "var(--size-page)", prose: "var(--size-prose)" },
      scale: { zoom: "var(--scale-zoom)" },
      textUnderlineOffset: { link: "var(--underline-offset)", tab: "var(--underline-offset-tab)" },
      transitionDuration: { fast: "var(--duration-fast)", base: "var(--duration-base)" },
      transitionTimingFunction: { out: "var(--ease-out)" },
      aspectRatio: { cover: "var(--ratio-cover)" },
    },
  },
  plugins: [],
} satisfies Config;
