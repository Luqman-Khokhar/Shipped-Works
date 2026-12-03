import { Link, useLocation, useViewTransitionState } from "react-router-dom";
import { platformSummary, projectPath } from "@/lib/projects";
import type { Project } from "@/types/project";
import { ProjectCover } from "./ProjectCover";
import { VisitButton } from "./VisitButton";

const SIZES = "(min-width: 1024px) 36rem, (min-width: 640px) 50vw, 100vw";

export function ProjectCard({ project, priority }: { project: Project; priority: boolean }) {
  const { search } = useLocation();
  const to = { pathname: projectPath(project.slug), search };
  const transitioning = useViewTransitionState(to);
  const [primaryLink] = project.links;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition duration-base ease-out focus-within:shadow-raised hover:translate-y-lift hover:shadow-raised">
      <div style={{ viewTransitionName: transitioning ? "project-cover" : "none" }}>
        <ProjectCover project={project} sizes={SIZES} priority={priority} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
        <p className="eyebrow">{platformSummary(project)}</p>
        <h2 className="text-heading">
          {/* The pseudo-element stretches the link over the whole card. */}
          <Link to={to} viewTransition className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h2>
        <p className="text-small text-ink-muted">{project.category}</p>
      </div>
      {/* After the title link in the DOM, so keyboard order reads name first. */}
      {primaryLink && <VisitButton link={primaryLink} context={project.title} />}
    </article>
  );
}
