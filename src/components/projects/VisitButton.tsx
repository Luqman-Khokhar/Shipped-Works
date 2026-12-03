import { ArrowUpRight } from "lucide-react";
import type { ProjectLink } from "@/types/project";

/** Hidden until the card is hovered or focused; always shown where there is no hover. */
const REVEAL =
  "[@media(hover:hover)]:translate-y-1 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100";

/** A shortcut from a card straight to the project's site or store listing. */
export function VisitButton({ link, context }: { link: ProjectLink; context: string }) {
  const name = `${link.label} for ${context} (opens in a new tab)`;
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      title={link.label}
      className={`absolute right-3 top-3 z-10 inline-flex size-control items-center justify-center rounded-pill bg-surface text-ink shadow-raised transition duration-base ease-out hover:bg-accent hover:text-on-accent active:scale-press ${REVEAL}`}
    >
      <ArrowUpRight aria-hidden="true" className="size-5" />
    </a>
  );
}
