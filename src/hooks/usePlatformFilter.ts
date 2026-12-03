import { isPlatform } from "@/lib/projects";
import type { Platform } from "@/types/project";
import { useQueryParam } from "./useQueryParam";

export function usePlatformFilter() {
  const [value, set] = useQueryParam("platform");
  const platform = isPlatform(value) ? value : null;
  return [platform, (next: Platform | null) => set(next)] as const;
}
