import type { CaseStudy } from "@/types/project";

const PARTS: readonly { key: keyof CaseStudy; label: string }[] = [
  { key: "problem", label: "Problem" },
  { key: "solution", label: "Solution" },
  { key: "outcome", label: "Outcome" },
];

export function CaseStudySummary({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <dl>
      {PARTS.map(({ key, label }) => (
        <div key={key} className="grid gap-x-6 gap-y-1 border-b border-line py-4 first:pt-0 sm:grid-cols-[var(--size-term)_minmax(0,1fr)]">
          <dt className="font-semibold">{label}</dt>
          <dd className="text-ink-muted">{caseStudy[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
