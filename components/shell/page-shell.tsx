import type { ReactNode } from "react";

/**
 * Page body. Header and footer are mounted once in the root layout
 * so they persist across navigations; this only sets the content column.
 * Phones keep the narrow reading column; desktop gets the full site width.
 */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main
      className="shell-container flex-1 flex flex-col relative pt-28 md:pt-36 lg:pt-44 min-h-dvh short-screen:pt-20"
      id="main"
    >
      {children}
    </main>
  );
}
