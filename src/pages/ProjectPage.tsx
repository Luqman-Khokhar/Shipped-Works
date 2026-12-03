import { Link, useLocation, useParams } from "react-router-dom";
import { Footer } from "@/components/layout/Footer";
import { CaseStudySummary } from "@/components/projects/CaseStudySummary";
import { DetailSection } from "@/components/projects/DetailSection";
import { LineList } from "@/components/projects/LineList";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { ProjectPager } from "@/components/projects/ProjectPager";
import { Container } from "@/components/ui/Container";
import { projects } from "@/data/projects";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { usePlatformFilter } from "@/hooks/usePlatformFilter";
import { fieldColor, findWithNeighbours, platformSummary } from "@/lib/projects";
import type { Project } from "@/types/project";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectPage() {
  const { slug } = useParams();
  const [platform] = usePlatformFilter();
  const match = findWithNeighbours(projects, slug, platform);
  if (!match) return <NotFoundPage />;
  return <ProjectDetail key={match.project.slug} {...match} />;
}

function ProjectDetail({ project, previous, next }: { project: Project; previous: Project; next: Project }) {
  useDocumentTitle(project.title);
  const { search } = useLocation();

  return (
    <>
      <Container>
        <div className="flex min-h-bar items-center justify-between gap-6 border-b border-line">
          <Link to={{ pathname: "/", search }} viewTransition className="text-link">
            All projects
          </Link>
          <p className="meta">{platformSummary(project)}</p>
        </div>

        <header className="grid items-end gap-x-6 gap-y-3 py-8 md:grid-cols-12 md:py-12">
          <div className="md:col-span-7">
            <h1 className="text-title font-medium">{project.title}</h1>
            <p className="mt-2 text-lead text-ink-muted">{project.category}</p>
          </div>
          <ProjectLinks project={project} links={project.links} className="md:col-span-5 md:justify-end" />
        </header>

        {/* The cover sits on a mat of its own field color. */}
        <div className="p-3 sm:p-6 lg:px-24 lg:py-12" style={{ backgroundColor: fieldColor(project.slug) }}>
          <div className="mx-auto max-w-5xl" style={{ viewTransitionName: "project-cover" }}>
            <ProjectCover project={project} sizes="(min-width: 1100px) 64rem, 94vw" priority />
          </div>
        </div>

        <div className="grid items-start gap-x-6 gap-y-10 py-10 md:grid-cols-12 md:py-14">
          <div className="grid gap-10 md:col-span-7">
            <div className="grid gap-3">
              <p className="max-w-prose text-item font-normal">{project.description}</p>
              {project.note && <p className="meta">{project.note}</p>}
            </div>
            {project.caseStudy && (
              <DetailSection title="Case study">
                <CaseStudySummary caseStudy={project.caseStudy} />
              </DetailSection>
            )}
          </div>
          <div className="grid gap-10 md:col-span-4 md:col-start-9">
            <DetailSection title="Key features">
              <LineList items={project.features} />
            </DetailSection>
            <DetailSection title="Built with">
              <LineList items={project.tech} />
            </DetailSection>
          </div>
        </div>

        <ProjectPager previous={previous} next={next} />
      </Container>
      <Footer />
    </>
  );
}
