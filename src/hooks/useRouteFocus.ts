import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/** Moves focus to the returned element after a page change, so screen readers announce the new page. */
export function useRouteFocus<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { pathname } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    ref.current?.focus({ preventScroll: true });
  }, [pathname]);

  return ref;
}
