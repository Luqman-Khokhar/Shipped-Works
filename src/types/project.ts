export const PLATFORMS = ["web", "mobile"] as const;

export type Platform = (typeof PLATFORMS)[number];

export type ProjectLink = {
  label: string;
  href: string;
  /** Shown on the project page only, not in the catalogue. */
  secondary?: boolean;
};

export type CaseStudy = {
  problem: string;
  solution: string;
  outcome: string;
};

export type Project = {
  /** URL segment, and the file name of the project's images. */
  slug: string;
  title: string;
  category: string;
  /** One line for the catalogue. */
  summary: string;
  platforms: readonly Platform[];
  description: string;
  features: readonly string[];
  tech: readonly string[];
  coverAlt: string;
  links: readonly ProjectLink[];
  caseStudy?: CaseStudy;
  note?: string;
};
