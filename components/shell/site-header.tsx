"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "@/lib/motion-client";
import { LinkPending } from "@/components/primitives/LinkPending";
import { CommandPaletteTrigger } from "@/components/shell/command-palette-trigger";
import { HeaderMenu } from "@/components/shell/header-menu";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { Icon } from "@/components/icon";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site-data";

/** Primary desktop destinations. Everything else lives in the index menu. */
const desktopNav = [
  { href: "/projects", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
] as const;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/**
 * Fixed top bar. Phones get the compact profile bar + index menu (the bottom
 * tab bar handles primary nav). From `md` up it becomes a full site header:
 * plain inline links (the current page underlined), the index menu, and a CTA.
 *
 * Gains a hairline once the page scrolls, and carries a reading-progress rule.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLUListElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  // Motion value subscription: React only re-renders when the boolean flips.
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));


  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 pt-safe transition-[background-color,box-shadow] duration-300",
        scrolled
          ? "bg-surface/80 backdrop-blur-xl shadow-[0_1px_0_0_var(--color-border-hairline)]"
          : "bg-surface/0",
      )}
    >
      {/* Landscape phones get a shorter bar so the two fixed bars do not eat the
          390px of height they have to work with. */}
      <div className="shell-container h-16 md:h-[4.5rem] short-screen:h-14 flex items-center justify-between gap-4">
        {/* ------------------------------------------------------------ brand */}
        <Link
          aria-label={`${site.name}, home`}
          className="flex items-center gap-space-sm min-w-0 group"
          href="/"
        >
          <span className="w-8 h-8 md:w-9 md:h-9 rounded-[3px] bg-primary-container text-on-primary flex items-center justify-center font-label-section text-label-section font-semibold shrink-0 transition-transform duration-300 group-hover:bg-primary">
            {site.initials}
          </span>
          <span className="flex flex-col min-w-0">
            <span className="font-headline-md text-headline-md text-text-primary truncate tracking-tight">
              {site.name}
            </span>
            <span className="font-body-sm text-body-sm text-text-muted truncate xl:hidden">
              {site.role}
            </span>
          </span>
        </Link>

        {/* ----------------------------------------------------- desktop nav */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul
            className="relative flex items-center gap-1"
            ref={navRef}
          >
          {desktopNav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
              <Link
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-3 py-1.5 font-body-sm text-body-sm transition-colors duration-200",
                  active
                    ? "text-text-primary underline decoration-1 underline-offset-[6px]"
                    : "text-text-secondary hover:text-text-primary",
                )}
                data-nav-href={item.href}
                href={item.href}
              >
                <span className="relative">{item.label}</span>
                <LinkPending className="bottom-0.5" />
              </Link>
              </li>
            );
          })}
          </ul>
        </nav>

        {/* ----------------------------------------------------------- right */}
        <div className="flex items-center gap-2 shrink-0">
          <CommandPaletteTrigger />
          <Link
            className="hidden md:inline-flex items-center gap-1.5 h-9 pl-3.5 pr-3 rounded-[3px] bg-primary text-on-primary font-body-sm text-body-sm font-medium hover:bg-primary-container transition-colors group"
            data-track="Contact CTA Clicked"
            data-track-from="header"
            href="/contact#inquiryForm"
          >
            Start a project
            <Icon
              className="transition-transform duration-300 group-hover:translate-x-0.5"
              name="arrow_forward"
              size={15}
            />
          </Link>
          <HeaderMenu />
          <ThemeToggle />
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        className={cn(
          "absolute left-0 right-0 bottom-0 h-px origin-left bg-text-primary/40 transition-opacity",
          scrolled ? "opacity-100" : "opacity-0",
        )}
        style={{ scaleX: progress }}
      />
    </header>
  );
}
