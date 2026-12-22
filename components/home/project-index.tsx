"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { cn } from "@/lib/utils";

/** Phones list this many, then link to the full archive. */
const PHONE_ROWS = 5;

type Row = { slug: string; title: string; summary: string; status: string; poster: ReactNode };

/**
 * The rest of the archive as an index. With a mouse, a preview follows the
 * cursor down the right-hand side; on touch and keyboard the rows carry everything on their own.
 */
export function ProjectIndex({ rows }: { rows: readonly Row[] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let raf = 0;
    const step = () => {
      const k = still ? 1 : 0.16;
      now.x += (target.x - now.x) * k;
      now.y += (target.y - now.y) * k;
      preview.style.transform = `translate3d(${now.x}px, ${now.y}px, 0)`;
      raf = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.3 ? requestAnimationFrame(step) : 0;
    };
    const place = (e: PointerEvent, jump: boolean) => {
      const box = list.getBoundingClientRect();
      // Held to the right, past the text, with a little give toward the cursor.
      target.x = box.width - preview.offsetWidth - (1 - (e.clientX - box.left) / box.width) * 24;
      target.y = e.clientY - box.top - preview.offsetHeight / 2;
      if (jump) Object.assign(now, target);
      if (!raf) raf = requestAnimationFrame(step);
    };
    const enter = (e: PointerEvent) => {
      setArmed(true);
      place(e, true);
    };
    const move = (e: PointerEvent) => place(e, false);
    list.addEventListener("pointerenter", enter);
    list.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      list.removeEventListener("pointerenter", enter);
      list.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div className="relative" onPointerLeave={() => setActive(null)} ref={listRef}>
      <ul className="border-t border-border-hairline">
        {rows.map((row, i) => (
          <li className={cn("border-b border-border-hairline", i >= PHONE_ROWS && "max-md:hidden")} key={row.slug} onPointerEnter={() => setActive(i)}>
            <Link
              className={cn(
                "grid gap-x-10 gap-y-1 py-5 transition-opacity duration-200 md:grid-cols-12 md:items-baseline",
                active !== null && active !== i && "md:opacity-45",
              )}
              href={`/projects/${row.slug}`}
            >
              <span className="text-[1.25rem] leading-7 font-medium tracking-[-0.02em] text-text-primary md:col-span-4">
                {row.title}
              </span>
              <span className="text-body-md text-text-secondary md:col-span-5">{row.summary}</span>
              <span className="text-body-sm text-text-muted md:col-span-3 md:text-right">{row.status}</span>
            </Link>
          </li>
        ))}
      </ul>
      {rows.length > PHONE_ROWS && (
        <Link
          className="flex h-14 items-center justify-between text-body-md font-medium text-text-primary md:hidden"
          href="/projects"
        >
          {rows.length - PHONE_ROWS} more projects
          <Icon name="arrow_forward" size={16} />
        </Link>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10 hidden h-52 w-80 md:block"
        ref={previewRef}
      >
        <div
          className={cn(
            "raised relative size-full overflow-hidden rounded-xl transition-[opacity,scale] duration-200 ease-(--ease-out)",
            active === null ? "scale-95 opacity-0" : "scale-100 opacity-100",
          )}
        >
          {armed &&
            rows.map((row, i) => (
              <div
                className={cn("absolute inset-0 transition-opacity duration-200", i === active ? "opacity-100" : "opacity-0")}
                key={row.slug}
              >
                {row.poster}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
