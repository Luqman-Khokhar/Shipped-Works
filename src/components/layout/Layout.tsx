import { Outlet, ScrollRestoration } from "react-router-dom";
import { useRouteFocus } from "@/hooks/useRouteFocus";
import { Footer } from "./Footer";
import { Header } from "./Header";

const MAIN_ID = "main";

export function Layout() {
  const mainRef = useRouteFocus<HTMLElement>();

  return (
    <div className="flex min-h-dvh flex-col">
      <a href={`#${MAIN_ID}`} className="sr-only rounded-pill bg-ink px-4 py-2 text-surface focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id={MAIN_ID} ref={mainRef} tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
