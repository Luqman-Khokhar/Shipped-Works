import { platformSummary, primaryLinks } from "@/lib/projects";
import type { Project } from "@/types/project";
import { CoverLink } from "./CoverLink";
import { ProjectLinks } from "./ProjectLinks";
import { TitleLink } from "./TitleLink";

const EAGER_COUNT = 4;

/** The narrow-screen catalogue: thumbnail beside the name, links underneath. */
export function ProjectRows({ projects }: { projects: readonly Project[] }) {
  return (
    <ul>
      {projects.map((project, index) => (
        <li key={project.slug} className="grid grid-cols-[theme(spacing.thumb)_minmax(0,1fr)] gap-x-3.5 border-b border-line pb-2 pt-4">
          <CoverLink project={project} sizes="7.5rem" priority={index < EAGER_COUNT} className="self-start" />
          <div className="flex min-w-0 flex-col gap-0.5">
            <h2>
              <TitleLink project={project} />
            </h2>
            <p className="text-small text-ink-muted">{project.summary}</p>
            <p className="meta mt-1">{platformSummary(project)}</p>
          </div>
          <ProjectLinks project={project} links={primaryLinks(project)} className="col-span-2" />
        </li>
      ))}
    </ul>
  );
}
