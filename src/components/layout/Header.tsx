import { Link } from "react-router-dom";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";

export function Header() {
  return (
    <header className="border-b border-line">
      <Container className="flex h-16 items-center">
        <Link to="/" viewTransition className="flex min-h-control items-center gap-2.5 text-lead font-semibold">
          <img src="/favicon.svg" alt="" width={28} height={28} />
          {site.name}
        </Link>
      </Container>
    </header>
  );
}
