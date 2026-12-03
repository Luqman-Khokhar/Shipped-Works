import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TextButtonProps = {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
};

/** A toggle drawn as text; the pressed one is underlined. */
export function TextButton({ pressed, onClick, children }: TextButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "min-h-control text-body font-medium transition-colors duration-fast hover:text-ink",
        pressed ? "text-ink underline decoration-2 underline-offset-tab" : "text-ink-muted",
      )}
    >
      {children}
    </button>
  );
}
