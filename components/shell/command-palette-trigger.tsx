"use client";

import { OPEN_EVENT } from "@/components/shell/command-palette-event";
import { Button } from "@/components/ui/button";

/**
 * Opens the search palette. Lives apart from the dialog so the header does
 * not pull the palette and its index into every page's first load; the dialog
 * arrives on first use (see `LazyCommandPalette`).
 */
export function CommandPaletteTrigger() {
  return (
    <Button
      aria-keyshortcuts="Meta+K Control+K"
      aria-label="Search the site"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      size="icon"
      title="Search (⌘K)"
      type="button"
      variant="ghost"
    >
      <svg aria-hidden="true" fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" viewBox="0 0 24 24" width="18">
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4" />
      </svg>
    </Button>
  );
}
