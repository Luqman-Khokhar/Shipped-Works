import { Link, useLocation } from "react-router-dom";
import { projectPath } from "@/lib/projects";
import type { Project } from "@/types/project";

export function ProjectPager({ previous, next }: { previous: Project; next: Project }) {
  const { search } = useLocation();
  const entries = [
    { label: "Previous", project: previous, align: "" },
    { label: "Next", project: next, align: "items-end text-right" },
  ];
  return (
    <nav aria-label="More projects" className="grid grid-cols-2 gap-6 border-t border-ink pt-3">
      {entries.map(({ label, project, align }) => (
        <Link key={label} to={{ pathname: projectPath(project.slug), search }} viewTransition className={`group flex min-h-control flex-col gap-1 ${align}`}>
          <span className="meta">{label}</span>
          <span className="text-item font-semibold decoration-1 underline-offset-link group-hover:underline">{project.title}</span>
        </Link>
      ))}
    </nav>
  );
}
