import { ArrowLeft } from "lucide-react";
import { Link, useLocation, useParams } from "react-router-dom";
import { CaseStudySummary } from "@/components/projects/CaseStudySummary";
import { DetailSection } from "@/components/projects/DetailSection";
import { FeatureList } from "@/components/projects/FeatureList";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { ProjectPager } from "@/components/projects/ProjectPager";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { TagList } from "@/components/ui/TagList";
import { projects } from "@/data/projects";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { usePlatformFilter } from "@/hooks/usePlatformFilter";
import { findWithNeighbours, platformSummary } from "@/lib/projects";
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
    <Container className="grid gap-10 py-8 md:py-12">
      <Link to={{ pathname: "/", search }} viewTransition className="inline-flex min-h-control items-center gap-2 justify-self-start text-small font-semibold text-ink-muted transition-colors duration-fast hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" />
        All projects
      </Link>

      <header className="flex flex-col items-start gap-4">
        <img src={`/images/icons/${project.slug}.webp`} alt="" width={160} height={160} className="h-14 w-auto max-w-40 object-contain object-left" />
        <p className="eyebrow">{platformSummary(project)}</p>
        <h1 className="text-title">{project.title}</h1>
        <p className="text-lead text-ink-muted">{project.category}</p>
      </header>

      <div className="overflow-hidden rounded-media border border-line shadow-raised" style={{ viewTransitionName: "project-cover" }}>
        <ProjectCover project={project} sizes="(min-width: 1216px) 71rem, 100vw" priority />
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16">
        <div className="grid gap-8">
          <p className="max-w-prose text-lead">{project.description}</p>
          {project.caseStudy && (
            <DetailSection title="Case study">
              <CaseStudySummary caseStudy={project.caseStudy} />
            </DetailSection>
          )}
          <DetailSection title="Key features">
            <FeatureList features={project.features} />
          </DetailSection>
        </div>

        <aside aria-label="Project facts" className="grid gap-8">
          <DetailSection title="Built with">
            <TagList items={project.tech} label="Technologies" />
          </DetailSection>
          {(project.links.length > 0 || project.note) && (
            <DetailSection title="Availability">
              <div className="flex flex-col items-start gap-3">
                {project.links.map((link, index) => (
                  <ExternalLink key={link.href} {...link} context={project.title} variant={index === 0 ? "primary" : "secondary"} />
                ))}
                {project.note && <p className="text-small text-ink-muted">{project.note}</p>}
              </div>
            </DetailSection>
          )}
        </aside>
      </div>

      <ProjectPager previous={previous} next={next} />
    </Container>
  );
}
