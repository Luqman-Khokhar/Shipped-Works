import { useSearchParams } from "react-router-dom";

/** One choice kept in the URL, so a filtered or re-arranged list can be shared as a link. */
export function useQueryParam(name: string) {
  const [params, setParams] = useSearchParams();
  const set = (value: string | null) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  return [params.get(name), set] as const;
}
