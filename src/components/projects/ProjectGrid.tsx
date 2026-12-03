import type { Project } from "@/types/project";
import { ProjectCard } from "./ProjectCard";

/** Covers in the first row load eagerly. */
const EAGER_COUNT = 3;

export function ProjectGrid({ projects }: { projects: readonly Project[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-8 gap-y-14 pt-10 lg:grid-cols-3">
      {projects.map((project, index) => (
        <li key={project.slug}>
          <ProjectCard project={project} priority={index < EAGER_COUNT} />
        </li>
      ))}
    </ul>
  );
}
