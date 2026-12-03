import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { buttonClass, type ButtonVariant } from "./buttonClass";

type ExternalLinkProps = {
  href: string;
  label: string;
  /** Extra context for screen readers, such as the project name. */
  context: string;
  variant?: ButtonVariant;
};

export function ExternalLink({ href, label, context, variant = "primary" }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn(buttonClass(variant))}>
      {label}
      <span className="sr-only">
        {" "}
        for {context} (opens in a new tab)
      </span>
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </a>
  );
}
