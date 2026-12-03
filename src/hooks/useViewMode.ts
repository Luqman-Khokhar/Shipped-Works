import { useQueryParam } from "./useQueryParam";

export type ViewMode = "grid" | "list";

export function useViewMode() {
  const [value, set] = useQueryParam("view");
  const view: ViewMode = value === "list" ? "list" : "grid";
  return [view, (next: ViewMode) => set(next === "list" ? next : null)] as const;
}
