import { PlatformFilter } from "@/components/projects/PlatformFilter";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";
import { projects } from "@/data/projects";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { usePlatformFilter } from "@/hooks/usePlatformFilter";
import { filterByPlatform } from "@/lib/projects";

export function HomePage() {
  useDocumentTitle();
  const [platform, setPlatform] = usePlatformFilter();
  const visible = filterByPlatform(projects, platform);

  return (
    <Container className="py-section">
      <header className="max-w-prose">
        <p className="eyebrow">{site.eyebrow}</p>
        <h1 className="mt-4 text-display">{site.headline}</h1>
        <p className="mt-5 text-lead text-ink-muted">{site.intro}</p>
      </header>

      <div className="mb-8 mt-12 flex flex-wrap items-center justify-between gap-4">
        <PlatformFilter selected={platform} onSelect={setPlatform} />
        <p role="status" className="text-small text-ink-muted">
          Showing {visible.length} of {projects.length} projects
        </p>
      </div>

      <ProjectGrid projects={visible} />
    </Container>
  );
}
