"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CommandPaletteTrigger } from "@/components/shell/command-palette-trigger";
import { SiteMenu } from "@/components/shell/site-menu";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { LinkPending } from "@/components/primitives/LinkPending";
import { Button } from "@/components/ui/button";
import { useMotionValueEvent, useScroll } from "@/lib/motion-client";
import { site } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/writing", label: "Writing" },
  { href: "/freelance", label: "Freelance" },
  { href: "/about", label: "About" },
] as const;

/**
 * Transparent over the page's opening, solid once content passes under it.
 * On the home page the bar starts inside the hero's inset panel.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 pt-safe transition-[background-color,box-shadow] duration-200",
        scrolled ? "bg-surface/90 shadow-[0_1px_0_0_var(--color-border-hairline)] backdrop-blur-lg" : "bg-transparent",
      )}
    >
      <div
        className={cn(
          "shell-container grid grid-cols-[1fr_auto] items-center transition-[height] duration-200 lg:grid-cols-[1fr_auto_1fr] short-screen:h-14",
          scrolled ? "h-16" : "h-20",
        )}
      >
        <Link
          className="-ml-1 inline-flex min-h-11 w-fit items-center rounded-lg px-1 text-[1.125rem] font-medium tracking-[-0.02em] text-text-primary"
          href="/"
        >
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-10 items-center rounded-lg px-3.5 text-body-sm transition-colors duration-150",
                      active
                        ? "bg-text-primary/6 font-medium text-text-primary"
                        : "text-text-primary/75 hover:text-text-primary",
                    )}
                    href={item.href}
                  >
                    {item.label}
                    <LinkPending className="bottom-1" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-1">
          <CommandPaletteTrigger />
          <ThemeToggle />
          <Button asChild className="ml-1.5 max-sm:hidden" size="sm">
            <Link data-track="Contact CTA Clicked" data-track-from="header" href="/contact">
              Get in touch
            </Link>
          </Button>
          <SiteMenu />
        </div>
      </div>
    </header>
  );
}
