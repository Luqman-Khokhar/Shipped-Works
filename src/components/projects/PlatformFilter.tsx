import { cn } from "@/lib/cn";
import { PLATFORM_LABELS } from "@/lib/projects";
import { PLATFORMS, type Platform } from "@/types/project";

const OPTIONS: readonly { value: Platform | null; label: string }[] = [
  { value: null, label: "All" },
  ...PLATFORMS.map((value) => ({ value, label: PLATFORM_LABELS[value] })),
];

type PlatformFilterProps = {
  selected: Platform | null;
  onSelect: (platform: Platform | null) => void;
};

export function PlatformFilter({ selected, onSelect }: PlatformFilterProps) {
  return (
    <div role="group" aria-label="Filter by platform" className="inline-flex gap-1 rounded-pill border border-line bg-surface p-1">
      {OPTIONS.map(({ value, label }) => {
        const active = value === selected;
        return (
          <button
            key={label}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(value)}
            className={cn(
              "min-h-control rounded-pill px-5 text-small font-semibold transition duration-fast ease-out active:scale-press",
              active ? "bg-ink text-surface" : "text-ink-muted hover:bg-surface-muted hover:text-ink",
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
