import { Check } from "lucide-react";

export function FeatureList({ features }: { features: readonly string[] }) {
  return (
    <ul className="grid gap-3">
      {features.map((feature) => (
        <li key={feature} className="flex gap-3">
          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
          {feature}
        </li>
      ))}
    </ul>
  );
}
