import { useSearchParams } from "react-router-dom";
import { isPlatform } from "@/lib/projects";
import type { Platform } from "@/types/project";

const PARAM = "platform";

/** The filter lives in the URL, so a filtered list can be shared as a link. */
export function usePlatformFilter() {
  const [params, setParams] = useSearchParams();
  const value = params.get(PARAM);
  const platform = isPlatform(value) ? value : null;
  const setPlatform = (next: Platform | null) => setParams(next ? { [PARAM]: next } : {}, { replace: true, preventScrollReset: true });
  return [platform, setPlatform] as const;
}
