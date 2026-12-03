import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { filterByPlatform, findWithNeighbours, isPlatform } from "./projects";

describe("project data", () => {
  it("has unique slugs", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });

  it("has every image on disk", () => {
    const paths = projects.flatMap(({ slug }) => [`covers/${slug}`, `covers/800/${slug}`]);
    expect(paths.filter((path) => !existsSync(`public/images/${path}.webp`))).toEqual([]);
  });

  it("has a field color token for every project", () => {
    const tokens = readFileSync("src/styles/tokens.css", "utf8");
    expect(projects.filter(({ slug }) => !tokens.includes(`--field-${slug}:`))).toEqual([]);
  });

  it("links over https only", () => {
    const links = projects.flatMap((p) => p.links);
    expect(links.every((link) => link.href.startsWith("https://"))).toBe(true);
  });
});

describe("project helpers", () => {
  it("lists a cross-platform project under both platforms", () => {
    for (const platform of ["web", "mobile"] as const) {
      expect(filterByPlatform(projects, platform).map((p) => p.slug)).toContain("alsalaam");
    }
  });

  it("returns everything without a filter", () => {
    expect(filterByPlatform(projects, null)).toHaveLength(projects.length);
  });

  it("rejects unknown platforms", () => {
    expect(isPlatform("desktop")).toBe(false);
    expect(isPlatform(null)).toBe(false);
  });

  it("keeps neighbours inside the filter", () => {
    const match = findWithNeighbours(projects, "nexgen", "web");
    expect(match?.previous.platforms).toContain("web");
    expect(match?.next.platforms).toContain("web");
  });

  it("wraps neighbours round the ends", () => {
    expect(findWithNeighbours(projects, projects[0]?.slug)?.previous).toBe(projects.at(-1));
    expect(findWithNeighbours(projects, "missing")).toBeNull();
  });
});
