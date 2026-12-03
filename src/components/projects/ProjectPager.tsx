import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { buttonClass } from "@/components/ui/buttonClass";
import { projectPath } from "@/lib/projects";
import type { Project } from "@/types/project";

export function ProjectPager({ previous, next }: { previous: Project; next: Project }) {
  const { search } = useLocation();
  return (
    <nav aria-label="More projects" className="flex flex-wrap justify-between gap-3 border-t border-line pt-8">
      <Link to={{ pathname: projectPath(previous.slug), search }} viewTransition className={buttonClass("secondary")}>
        <ArrowLeft aria-hidden="true" className="size-4" />
        <span className="sr-only">Previous project: </span>
        {previous.title}
      </Link>
      <Link to={{ pathname: projectPath(next.slug), search }} viewTransition className={buttonClass("secondary")}>
        <span className="sr-only">Next project: </span>
        {next.title}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </nav>
  );
}
