import { Link, useLocation, useViewTransitionState } from "react-router-dom";
import { cn } from "@/lib/cn";
import { projectPath } from "@/lib/projects";
import type { Project } from "@/types/project";
import { ProjectCover } from "./ProjectCover";

type CoverLinkProps = {
  project: Project;
  sizes: string;
  priority: boolean;
  className?: string;
};

/** A pointer shortcut to the project page; keyboard and screen reader users use the title link. */
export function CoverLink({ project, sizes, priority, className }: CoverLinkProps) {
  const { search } = useLocation();
  const to = { pathname: projectPath(project.slug), search };
  const transitioning = useViewTransitionState(to);

  return (
    <Link to={to} viewTransition tabIndex={-1} aria-hidden="true" className={cn("group/cover block overflow-hidden", className)}>
      <div style={{ viewTransitionName: transitioning ? "project-cover" : "none" }}>
        <ProjectCover project={project} sizes={sizes} priority={priority} decorative className="transition-transform duration-base ease-out group-hover/cover:scale-zoom" />
      </div>
    </Link>
  );
}
