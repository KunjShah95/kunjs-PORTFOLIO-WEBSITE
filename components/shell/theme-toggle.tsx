"use client";

import { Icon } from "@/components/icon";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

/**
 * Runs before first paint to set `data-theme` on <html>.
 *
 * Inlined into the document rather than fetched, because a deferred module
 * would arrive *after* the first paint — which is exactly the flash this
 * exists to prevent. Dependency-free and wrapped in try/catch so a
 * storage-blocked browser still ends up with a theme.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem('${STORAGE_KEY}');if(t!=='light'&&t!=='dark'){t='light';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

/**
 * Light / dark switch.
 *
 * Deliberately holds no React state. The active theme is already in the DOM as
 * `data-theme`, so the icon is selected by CSS (`dark:` variant) rather than by
 * a client-side conditional. That keeps the button correct in the server HTML,
 * avoids a hydration mismatch against a value the server cannot know, and means
 * the first paint is already right.
 */
export function ThemeToggle({ className }: { className?: string }) {
  /**
   * Light-first default, whatever the OS prefers: it is the theme the site is
   * art-directed in. Deliberately no OS listener, so a system change
   * mid-session never undoes what the visitor is looking at.
   */

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next: Theme =
      root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    const apply = () => root.setAttribute("data-theme", next);

    // Where supported, the new theme grows out of the button as a circle.
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      apply();
    } else {
      const box = event.currentTarget.getBoundingClientRect();
      root.style.setProperty("--wipe-x", `${box.left + box.width / 2}px`);
      root.style.setProperty("--wipe-y", `${box.top + box.height / 2}px`);
      root.classList.add("theme-wipe");
      document
        .startViewTransition(apply)
        .finished.finally(() => root.classList.remove("theme-wipe"));
    }
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode: the toggle still works for this page view.
    }
  }

  return (
    <button
      aria-label="Switch between light and dark theme"
      className={`size-11 lg:size-10 shrink-0 rounded-lg text-text-secondary hover:text-text-primary hover:bg-text-primary/5 flex items-center justify-center pressable ${className ?? ""}`}
      onClick={toggle}
      type="button"
    >
      {/* Sun shows in dark mode (the action), moon in light (the action). */}
      <span
        aria-hidden="true"
        className="hidden dark:flex transition-transform duration-300 dark:rotate-0 rotate-90"
      >
        <Icon name="light_mode" size={18} />
      </span>
      <span
        aria-hidden="true"
        className="flex dark:hidden transition-transform duration-300 dark:-rotate-90 rotate-0"
      >
        <Icon name="dark_mode" size={18} />
      </span>
    </button>
  );
}
