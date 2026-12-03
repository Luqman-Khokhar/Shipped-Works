import { PLATFORMS, type Platform, type Project } from "@/types/project";

export const PLATFORM_LABELS: Record<Platform, string> = { web: "Web", mobile: "Mobile" };

export const isPlatform = (value: string | null): value is Platform => PLATFORMS.some((platform) => platform === value);

/** `null` means no filter. */
export const filterByPlatform = (items: readonly Project[], platform: Platform | null) =>
  platform ? items.filter((project) => project.platforms.includes(platform)) : items;

export const platformSummary = (project: Project) => project.platforms.map((platform) => PLATFORM_LABELS[platform]).join(" + ");

/** The field color token behind a project's cover. */
export const fieldColor = (slug: string) => `rgb(var(--field-${slug}))`;

/** Store and site links, without the supporting ones. */
export const primaryLinks = (project: Project) => project.links.filter((link) => !link.secondary);

export const projectPath = (slug: string) => `/projects/${slug}`;

/** The project, and its neighbours within the filtered list, wrapping round at both ends. */
export function findWithNeighbours(items: readonly Project[], slug: string | undefined, platform: Platform | null = null) {
  const project = items.find((item) => item.slug === slug);
  if (!project) return null;
  const filtered = filterByPlatform(items, platform);
  // A hand-edited address can name a project outside its own filter.
  const list = filtered.includes(project) ? filtered : items;
  const index = list.indexOf(project);
  const at = (offset: number) => list[(index + offset + list.length) % list.length] ?? project;
  return { project, previous: at(-1), next: at(1) };
}
