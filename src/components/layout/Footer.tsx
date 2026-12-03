import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { scrollToTop } from "@/lib/scrollToTop";
import { site } from "@/config/site";

/** `status` is the page's own note, such as how many projects are showing. */
export function Footer({ status }: { status?: ReactNode }) {
  return (
    <footer className="mt-16 md:mt-20">
      <Container className="pb-2">
        <div className="flex min-h-header flex-wrap items-center justify-between gap-x-6 border-t border-ink">
          <p className="meta hidden sm:block">{site.name}</p>
          {status}
          <button type="button" onClick={scrollToTop} className="meta min-h-control text-ink">
            Back to top
          </button>
        </div>
        <p className="meta pb-4">Product names and logos belong to their owners.</p>
      </Container>
    </footer>
  );
}
