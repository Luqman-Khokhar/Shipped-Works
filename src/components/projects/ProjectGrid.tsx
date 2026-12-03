import type { Project } from "@/types/project";
import { ProjectCard } from "./ProjectCard";

/** Covers in the first row load eagerly. */
const EAGER_COUNT = 2;

export function ProjectGrid({ projects }: { projects: readonly Project[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:gap-8">
      {projects.map((project, index) => (
        <li key={project.slug}>
          <ProjectCard project={project} priority={index < EAGER_COUNT} />
        </li>
      ))}
    </ul>
  );
}
