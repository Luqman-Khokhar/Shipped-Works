import { useId, type ReactNode } from "react";

export function DetailSection({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="border-t border-line pt-6">
      <h2 id={id} className="eyebrow mb-4">
        {title}
      </h2>
      {children}
    </section>
  );
}
