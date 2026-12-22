"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { indexItems, site } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/** Pages in the desktop bar get the large type; the rest sit below them. */
const primary = ["/projects", "/experience", "/writing", "/freelance", "/about"];

/**
 * Full-screen menu below `lg`. Radix owns the focus trap, Escape and scroll
 * lock; this only draws it.
 */
export function SiteMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  const lead = primary.flatMap((href) => indexItems.filter((item) => item.href === href));
  const rest = indexItems.filter((item) => !primary.includes(item.href) && item.href !== "/");

  return (
    <Dialog.Root onOpenChange={setOpen} open={open}>
      <Dialog.Trigger asChild>
        <Button aria-label="Open menu" className="lg:hidden" size="icon" variant="ghost">
          <Icon name="menu" size={20} />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="site-menu fixed inset-0 z-50 flex flex-col overflow-y-auto bg-surface pt-safe pb-safe"
        >
          <div className="shell-container flex h-20 shrink-0 items-center justify-between">
            <Dialog.Title className="text-[1.125rem] font-medium tracking-[-0.02em]">{site.name}</Dialog.Title>
            <Dialog.Close asChild>
              <Button aria-label="Close menu" size="icon" variant="ghost">
                <svg aria-hidden="true" fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" viewBox="0 0 24 24" width="20">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </Button>
            </Dialog.Close>
          </div>
          <nav aria-label="Menu" className="shell-container flex flex-1 flex-col justify-between gap-10 pt-4 pb-8">
            <ul>
              {lead.map((item) => (
                <li key={item.href}>
                  <Link
                    className={cn(
                      "flex min-h-14 items-center text-[2.25rem] leading-none font-medium tracking-[-0.035em]",
                      pathname.startsWith(item.href) ? "text-text-primary" : "text-text-primary/80",
                    )}
                    href={item.href}
                    onClick={() => setOpen(false)}
                  >
                    {item.href === "/projects" ? "Work" : item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="grid grid-cols-2 gap-x-6">
              {rest.map((item) => (
                <li key={item.href}>
                  <Link className="flex min-h-11 items-center text-body-md text-text-secondary" href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
