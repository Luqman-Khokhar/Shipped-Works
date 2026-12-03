import { useState } from "react";
import { cn } from "@/lib/cn";
import { platformSummary, primaryLinks } from "@/lib/projects";
import type { Project } from "@/types/project";
import { ProjectCover } from "./ProjectCover";
import { ProjectLinks } from "./ProjectLinks";
import { TitleLink } from "./TitleLink";

/** The list view: one line per project, with a preview of the one pointed at. */
export function ProjectTable({ projects }: { projects: readonly Project[] }) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const active = projects.find((project) => project.slug === activeSlug) ?? projects[0];

  return (
    <div className="grid grid-cols-12 items-start gap-x-6 pt-2">
      <ul className="col-span-12 xl:col-span-8">
        {projects.map((project) => (
          <li
            key={project.slug}
            onMouseEnter={() => setActiveSlug(project.slug)}
            onFocus={() => setActiveSlug(project.slug)}
            className={cn(
              "relative grid min-h-row grid-cols-[var(--cols-table)] items-center gap-x-5 border-b border-line px-3 py-2 transition-colors duration-fast hover:bg-hover",
              project === active && "xl:bg-hover",
            )}
          >
            <h2>
              {/* The pseudo-element stretches the link over the whole row. */}
              <TitleLink project={project} className="after:absolute after:inset-0" />
            </h2>
            <p className="text-small text-ink-muted">{project.summary}</p>
            <p className="meta">{platformSummary(project)}</p>
            <ProjectLinks project={project} links={primaryLinks(project)} fallback="Private build" className="justify-end" />
          </li>
        ))}
      </ul>
      {active && (
        <div aria-hidden="true" className="sticky top-6 col-span-4 hidden pt-3 xl:block">
          <ProjectCover project={active} sizes="28rem" decorative />
          <p className="meta mt-2.5">{active.title}</p>
        </div>
      )}
    </div>
  );
}
