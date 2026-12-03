import { TextButton } from "@/components/ui/TextButton";
import type { ViewMode } from "@/hooks/useViewMode";

const OPTIONS: readonly { value: ViewMode; label: string }[] = [
  { value: "grid", label: "Grid" },
  { value: "list", label: "List" },
];

export function ViewToggle({ selected, onSelect }: { selected: ViewMode; onSelect: (view: ViewMode) => void }) {
  return (
    <div role="group" aria-label="Layout" className="flex items-center gap-5">
      <span aria-hidden="true" className="meta">
        View
      </span>
      {OPTIONS.map(({ value, label }) => (
        <TextButton key={value} pressed={value === selected} onClick={() => onSelect(value)}>
          {label}
        </TextButton>
      ))}
    </div>
  );
}
