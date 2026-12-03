import type { CaseStudy } from "@/types/project";

const PARTS: readonly { key: keyof CaseStudy; label: string }[] = [
  { key: "problem", label: "Problem" },
  { key: "solution", label: "Solution" },
  { key: "outcome", label: "Outcome" },
];

export function CaseStudySummary({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <dl className="grid gap-5">
      {PARTS.map(({ key, label }) => (
        <div key={key}>
          <dt className="font-semibold">{label}</dt>
          <dd className="text-ink-muted">{caseStudy[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
