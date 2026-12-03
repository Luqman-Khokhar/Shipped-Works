import { TextButton } from "@/components/ui/TextButton";
import { filterByPlatform, PLATFORM_LABELS } from "@/lib/projects";
import { PLATFORMS, type Platform, type Project } from "@/types/project";

const OPTIONS: readonly { value: Platform | null; label: string }[] = [
  { value: null, label: "All" },
  ...PLATFORMS.map((value) => ({ value, label: PLATFORM_LABELS[value] })),
];

type PlatformFilterProps = {
  projects: readonly Project[];
  selected: Platform | null;
  onSelect: (platform: Platform | null) => void;
};

export function PlatformFilter({ projects, selected, onSelect }: PlatformFilterProps) {
  return (
    <div role="group" aria-label="Filter by platform" className="flex gap-6 md:gap-7">
      {OPTIONS.map(({ value, label }) => (
        <TextButton key={label} pressed={value === selected} onClick={() => onSelect(value)}>
          {label} <span className="font-mono text-count text-ink-muted">{filterByPlatform(projects, value).length}</span>
        </TextButton>
      ))}
    </div>
  );
}
