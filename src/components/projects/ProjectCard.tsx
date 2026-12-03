import { platformSummary, primaryLinks } from "@/lib/projects";
import type { Project } from "@/types/project";
import { CoverLink } from "./CoverLink";
import { ProjectLinks } from "./ProjectLinks";
import { TitleLink } from "./TitleLink";

const SIZES = "(min-width: 1440px) 27rem, (min-width: 1024px) 31vw, 47vw";

export function ProjectCard({ project, priority }: { project: Project; priority: boolean }) {
  return (
    <article className="flex h-full flex-col gap-3.5">
      <CoverLink project={project} sizes={SIZES} priority={priority} />
      <div className="flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-4">
          <h2>
            <TitleLink project={project} />
          </h2>
          <p className="meta whitespace-nowrap">{platformSummary(project)}</p>
        </div>
        <p className="text-small text-ink-muted">{project.summary}</p>
        <ProjectLinks project={project} links={primaryLinks(project)} />
      </div>
    </article>
  );
}
