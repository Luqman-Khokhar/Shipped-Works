import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";

export function Header() {
  return (
    <header>
      <Container>
        <div className="flex h-header items-center justify-between gap-4 border-b border-ink">
          <Link to="/" viewTransition className="inline-flex min-h-control items-center text-brand font-semibold">
            {site.name}
          </Link>
          <p className="meta text-right">
            <span className="sm:hidden">{site.shortTagline}</span>
            <span className="hidden sm:inline">{site.tagline}</span>
          </p>
        </div>
      </Container>
    </header>
  );
}
