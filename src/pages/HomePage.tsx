import { Footer } from "@/components/layout/Footer";
import { PlatformFilter } from "@/components/projects/PlatformFilter";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ProjectRows } from "@/components/projects/ProjectRows";
import { ProjectTable } from "@/components/projects/ProjectTable";
import { ViewToggle } from "@/components/projects/ViewToggle";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";
import { projects } from "@/data/projects";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePlatformFilter } from "@/hooks/usePlatformFilter";
import { useViewMode } from "@/hooks/useViewMode";
import { filterByPlatform } from "@/lib/projects";

export function HomePage() {
  useDocumentTitle();
  const [platform, setPlatform] = usePlatformFilter();
  const [view, setView] = useViewMode();
  const wide = useMediaQuery("(min-width: 768px)");
  const visible = filterByPlatform(projects, platform);
  const Catalogue = !wide ? ProjectRows : view === "list" ? ProjectTable : ProjectGrid;

  return (
    <>
      <Container>
        <div className="grid items-end gap-x-6 gap-y-3 pb-6 pt-8 md:grid-cols-12 md:pb-10 md:pt-14">
          <h1 className="text-title font-medium md:col-span-7">{site.headline}</h1>
          <p className="text-lead text-ink-muted md:col-span-4 md:col-start-9">{site.intro}</p>
        </div>

        <div className="flex min-h-bar items-center justify-between gap-6 border-y border-line">
          <PlatformFilter projects={projects} selected={platform} onSelect={setPlatform} />
          {wide && <ViewToggle selected={view} onSelect={setView} />}
        </div>

        {visible.length > 0 ? <Catalogue projects={visible} /> : <p className="py-16 text-item text-ink-muted">No projects under this filter yet.</p>}
      </Container>

      <Footer
        status={
          <p role="status" className="meta">
            Showing {visible.length} of {projects.length}
          </p>
        }
      />
    </>
  );
}
