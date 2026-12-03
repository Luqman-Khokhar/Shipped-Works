import { cn } from "@/lib/cn";
import type { Project } from "@/types/project";

type ProjectCoverProps = {
  project: Project;
  /** The rendered width, so the browser picks the right file. */
  sizes: string;
  /** Set for images visible on first paint. */
  priority?: boolean;
  className?: string;
};

export function ProjectCover({ project, sizes, priority = false, className }: ProjectCoverProps) {
  const { slug, coverAlt } = project;
  return (
    <img
      src={`/images/covers/800/${slug}.webp`}
      srcSet={`/images/covers/800/${slug}.webp 800w, /images/covers/${slug}.webp 1600w`}
      sizes={sizes}
      alt={coverAlt}
      width={1600}
      height={1000}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn("aspect-cover h-auto w-full bg-surface-muted object-cover", className)}
    />
  );
}
