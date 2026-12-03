import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Project, ProjectLink } from "@/types/project";

type ProjectLinksProps = {
  project: Project;
  links: readonly ProjectLink[];
  /** Shown when there is nothing to link to. */
  fallback?: string;
  className?: string;
};

/** Store and site links, straight out to the product. */
export function ProjectLinks({ project, links, fallback = "Private build, no public link", className }: ProjectLinksProps) {
  if (links.length === 0) return <p className={cn("meta flex min-h-control items-center", className)}>{fallback}</p>;
  return (
    <ul className={cn("flex flex-wrap gap-x-5", className)}>
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-link relative z-10 whitespace-nowrap">
            {link.label}
            <span className="sr-only">
              {" "}
              for {project.title} (opens in a new tab)
            </span>
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
