"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { drawFrame, type Palette } from "@/components/atmosphere/renderer";

type Props = {
  light: Palette;
  dark: Palette;
  seed?: number;
  /**
   * `drift` keeps the mist moving while on screen (one per view). `still`
   * draws a single frame and only comes alive while hovered.
   */
  mode?: "drift" | "still";
  flute?: number;
  rise?: number;
  className?: string;
};

const MAX_PIXELS = 2_000_000;

const backdrop = (p: Palette, rise: number) =>
  `linear-gradient(to top, ${p.near} 0%, ${p.far} ${rise * 70}%, ${p.horizon} ${rise * 100}%, ${p.sky} 100%)`;

/**
 * A landscape behind reeded glass. Purely decorative, so it is hidden from
 * assistive tech, and the CSS gradient under it is close enough that a
 * visitor without WebGL sees the same picture with less detail.
 */
export function Atmosphere({ light, dark, seed = 1, mode = "still", flute = 34, rise = 0.46, className }: Props) {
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
    let time = seed * 40;
    let last = 0;
    let raf = 0;
    let visible = false;
    let shown = false;
    // The surface that listens is the panel, so hovering its content counts.
    const surface = root.parentElement ?? root;

    const draw = () => {
      const night = document.documentElement.dataset.theme === "dark";
      const ok = drawFrame(canvas, scale, {
        palette: night ? dark : light,
        seed,
        time,
        pointer: [now.x, now.y],
        hover: now.hover,
        flute,
        // A tall panel stacks its text further down, so the hills sit lower.
        rise: canvas.width < canvas.height * 0.8 ? rise * 0.6 : rise,
      });
      if (ok === shown) return;
      shown = ok;
      canvas.toggleAttribute("data-ready", ok);
    };

    const settled = () =>
      Math.abs(target.hover - now.hover) < 0.004 &&
      Math.abs(target.x - now.x) + Math.abs(target.y - now.y) < 0.002;

    const tick = (t: number) => {
      raf = 0;
      const idle = settled();
      // The mist moves slowly enough that 30fps is indistinguishable, so
      // full rate is spent only while the glass is answering the pointer.
      if (idle && t - last < 32) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      time += dt;
      const k = 1 - Math.exp(-dt * 7);
      now.x += (target.x - now.x) * k;
      now.y += (target.y - now.y) * k;
      now.hover += (target.hover - now.hover) * (1 - Math.exp(-dt * 5));
      draw();
      if (mode === "drift" || !settled() || target.hover > 0) run();
    };

    const run = () => {
      if (!raf && visible && !document.hidden && !reduced.matches) raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    // Sizing a canvas wipes it, so an off-screen panel keeps its old frame
    // and is refitted when it comes back, right before it is drawn.
    const fit = () => {
      const { clientWidth, clientHeight } = root;
      // Soft imagery: past 1.5x, or about two million pixels, the extra
      // detail costs more than it shows.
      const budget = Math.sqrt(MAX_PIXELS / Math.max(1, clientWidth * clientHeight));
      scale = Math.min(window.devicePixelRatio || 1, 1.5, budget);
      const w = Math.round(clientWidth * scale);
      const h = Math.round(clientHeight * scale);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      draw();
    };

    const onMove = (e: PointerEvent) => {
      const box = root.getBoundingClientRect();
      target.x = (e.clientX - box.left) / box.width;
      target.y = 1 - (e.clientY - box.top) / box.height;
      if (target.hover === 0 && now.hover < 0.02) {
        now.x = target.x;
        now.y = target.y;
      }
      target.hover = 1;
      run();
    };
    const onLeave = () => {
      target.hover = 0;
      run();
    };
    const onVisibility = () => (document.hidden ? stop() : run());

    const sizes = new ResizeObserver(() => visible && fit());
    sizes.observe(root);
    const seen = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) return stop();
        fit();
        if (mode === "drift") run();
      },
      { rootMargin: "160px" },
    );
    seen.observe(root);
    const theme = new MutationObserver(() => visible && draw());
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    document.addEventListener("visibilitychange", onVisibility);
    if (fine.matches && !reduced.matches) {
      surface.addEventListener("pointermove", onMove);
      surface.addEventListener("pointerleave", onLeave);
    }

    return () => {
      stop();
      sizes.disconnect();
      seen.disconnect();
      theme.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      surface.removeEventListener("pointermove", onMove);
      surface.removeEventListener("pointerleave", onLeave);
    };
  }, [dark, flute, light, mode, rise, seed]);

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
