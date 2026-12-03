import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="py-8 text-small text-ink-muted">
        © {new Date().getFullYear()} {site.name}. Product names and logos belong to their owners.
      </Container>
    </footer>
  );
}
