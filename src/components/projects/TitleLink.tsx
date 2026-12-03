import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/cn";
import { projectPath } from "@/lib/projects";
import type { Project } from "@/types/project";

export function TitleLink({ project, className }: { project: Project; className?: string }) {
  const { search } = useLocation();
  return (
    <Link
      to={{ pathname: projectPath(project.slug), search }}
      viewTransition
      className={cn("text-item font-semibold decoration-1 underline-offset-link hover:underline", className)}
    >
      {project.title}
    </Link>
  );
}
