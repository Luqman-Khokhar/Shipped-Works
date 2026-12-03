import type { ReactNode } from "react";
import { Container } from "./Container";

/** A full-page notice with one way forward. */
export function Message({ title, text, action }: { title: string; text: string; action: ReactNode }) {
  return (
    <Container className="flex flex-col items-start gap-4 py-16 md:py-24">
      <h1 className="text-title font-medium">{title}</h1>
      <p className="max-w-prose text-lead text-ink-muted">{text}</p>
      {action}
    </Container>
  );
}
