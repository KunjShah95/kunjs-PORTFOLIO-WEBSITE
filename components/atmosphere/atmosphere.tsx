"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { drawFrame, speed, type Palette } from "@/components/atmosphere/renderer";

type Props = {
  light: Palette;
  dark: Palette;
  seed?: number;
  flute?: number;
  rise?: number;
  className?: string;
};

/** Soft imagery: past these budgets the extra detail costs more than it shows. */
const MAX_PIXELS = { fast: 1_600_000, slow: 500_000 };

/* Landscapes are drawn one at a time, when the browser has nothing better to
   do, so a page of them never holds up a scroll, a tap or the first paint. */
const queue = new Set<() => void>();
let queued = false;
function whenIdle(job: () => void) {
  queue.add(job);
  if (queued) return;
  queued = true;
  const idle = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 60));
  const next = () => {
    const [first] = queue;
    if (first) {
      queue.delete(first);
      first();
    }
    queued = queue.size > 0;
    if (queued) idle(next, { timeout: 500 });
  };
  idle(next, { timeout: 500 });
}

const backdrop = (p: Palette, rise: number) =>
  `linear-gradient(to top, ${p.near} 0%, ${p.far} ${rise * 70}%, ${p.horizon} ${rise * 100}%, ${p.sky} 100%)`;

/**
 * A landscape behind reeded glass. Purely decorative, so it is hidden from
 * assistive tech, and the CSS gradient under it is close enough that a
 * visitor without WebGL sees the same picture with less detail.
 *
 * It is a still: one frame, redrawn only when its size or the theme changes.
 * The glass clearing under a mouse is the only thing that animates.
 */
export function Atmosphere({ light, dark, seed = 1, flute = 34, rise = 0.46, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = ref.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let scale = 1;
    const target = { x: 0.7, y: 0.6, hover: 0 };
    const now = { x: 0.7, y: 0.6, hover: 0 };
    let last = 0;
    let raf = 0;
    let visible = false;
    let drawn = "";
    // The surface that listens is the panel, so hovering its content counts.
    const surface = root.parentElement ?? root;
    const night = () => document.documentElement.dataset.theme === "dark";

    const draw = () => {
      const ok = drawFrame(canvas, scale, {
        palette: night() ? dark : light,
        seed,
        pointer: [now.x, now.y],
        hover: now.hover,
        flute,
        // A tall panel stacks its text further down, so the hills sit lower.
        rise: canvas.width < canvas.height * 0.8 ? rise * 0.5 : rise,
      });
      canvas.toggleAttribute("data-ready", ok);
      return ok;
    };

    const settled = () =>
      Math.abs(target.hover - now.hover) < 0.004 &&
      Math.abs(target.x - now.x) + Math.abs(target.y - now.y) < 0.002;

    const tick = (t: number) => {
      raf = 0;
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      const k = 1 - Math.exp(-dt * 7);
      now.x += (target.x - now.x) * k;
      now.y += (target.y - now.y) * k;
      now.hover += (target.hover - now.hover) * (1 - Math.exp(-dt * 5));
      if (settled()) Object.assign(now, target);
      draw();
      if (!settled()) run();
    };
    const run = () => {
      if (!raf && visible && drawn) raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    // Sizing a canvas wipes it, so it is only ever sized right before a draw.
    const paint = () => {
      const { clientWidth, clientHeight } = root;
      if (!visible || !clientWidth || !clientHeight) return;
      const power = speed();
      if (power === "none") return;
      const budget = Math.sqrt(MAX_PIXELS[power] / (clientWidth * clientHeight));
      scale = Math.min(window.devicePixelRatio || 1, power === "slow" ? 1 : 1.5, budget);
      const w = Math.round(clientWidth * scale);
      const h = Math.round(clientHeight * scale);
      const wanted = `${w}x${h}${night()}`;
      if (wanted === drawn) return;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const first = !drawn;
      drawn = draw() ? wanted : "";
      if (first && drawn && power === "fast" && fine.matches && !reduced.matches) {
        surface.addEventListener("pointermove", onMove);
        surface.addEventListener("pointerleave", onLeave);
      }
    };
    const request = () => whenIdle(paint);

    const onMove = (e: PointerEvent) => {
      const box = root.getBoundingClientRect();
      target.x = (e.clientX - box.left) / box.width;
      target.y = 1 - (e.clientY - box.top) / box.height;
      if (target.hover === 0 && now.hover < 0.02) {
        now.x = target.x;
        now.y = target.y;
      }
      target.hover = 1;
      if (!raf) last = performance.now();
      run();
    };
    const onLeave = () => {
      target.hover = 0;
      if (!raf) last = performance.now();
      run();
    };

    const sizes = new ResizeObserver(() => visible && request());
    sizes.observe(root);
    const seen = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) request();
        else stop();
      },
      { rootMargin: "400px" },
    );
    seen.observe(root);
    const theme = new MutationObserver(() => visible && paint());
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      stop();
      queue.delete(paint);
      sizes.disconnect();
      seen.disconnect();
      theme.disconnect();
      surface.removeEventListener("pointermove", onMove);
      surface.removeEventListener("pointerleave", onLeave);
    };
  }, [dark, flute, light, rise, seed]);

  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 overflow-hidden bg-(image:--day) dark:bg-(image:--night)", className)}
      ref={ref}
      style={{ "--day": backdrop(light, rise), "--night": backdrop(dark, rise) } as React.CSSProperties}
    >
      <canvas className="size-full opacity-0 transition-opacity duration-500 data-ready:opacity-100" ref={canvasRef} />
    </div>
  );
}
