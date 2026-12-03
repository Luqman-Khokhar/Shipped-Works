import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary";

const BASE =
  "inline-flex min-h-control items-center justify-center gap-2 rounded-pill border px-5 text-small font-semibold transition duration-fast ease-out active:scale-press";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "border-accent bg-accent text-on-accent hover:border-accent-strong hover:bg-accent-strong",
  secondary: "border-line-strong bg-surface text-ink hover:border-ink hover:bg-surface-muted",
};

export const buttonClass = (variant: ButtonVariant = "primary") => cn(BASE, VARIANTS[variant]);
