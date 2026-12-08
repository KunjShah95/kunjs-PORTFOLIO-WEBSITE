"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "@/lib/motion-client";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site-data";

/**
 * The hero portrait, as the conference badge it was taken wearing.
 *
 * The photo is from DevFest Baroda, lanyard and all, so the portrait hangs
 * on one: a strap, a clip, and an ID card. Three layers of motion, each
 * driven by a separate motion value so they add up rather than fight:
 *
 * 1. Pendulum. The card gets a small nudge on load, swings briefly to rest
 *    like a real badge on a strap, then keeps a slow idle sway.
 * 2. Tilt. Over the card, it leans toward the cursor in 3D and a soft
 *    glare follows the pointer across the laminate.
 * 3. Throw. It can be grabbed and pulled; the rotation follows the pull
 *    and it springs back on release. On touch only a sideways pull is
 *    taken: vertical swipes belong to the page, so the card never traps
 *    scrolling on a phone (`touch-action: pan-y`, and the browser's
 *    pointercancel on scroll releases the card).
 *
 * Reduced motion drops only the motion nobody asked for (settle swing and idle
 * sway). Tilt and throw are user-driven and stay.
 *
 * The drag is hand-rolled on pointer events: the site loads Motion's
 * `domAnimation` bundle, which has no drag gesture, and pulling in `domMax`
 * for one card is not worth the bytes.
 */
export function HeroBadge({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  /* ---- 1. pendulum ------------------------------------------------- */
  const sway = useMotionValue(0);

  // No drop-in. The card is server-rendered at rest and painted before any
  // JavaScript runs, so lifting it for a fall made it vanish and then swing
  // in across the headline at ~1-2s: on a PC the whole intro read as a slow
  // site. Instead it starts where it hangs and gets a small nudge, a quick
  // underdamped settle, then the idle sway. No jump, because a velocity
  // impulse starts from the painted position.
  useEffect(() => {
    if (reduce) return;
    let idle: { stop: () => void } | undefined;
    const settle = animate(sway, 0, {
      type: "spring",
      stiffness: 40,
      damping: 4,
      velocity: -28,
      restDelta: 0.15,
      onComplete: () => {
        idle = animate(sway, [0, 2.2, 0, -2.2, 0], {
          duration: 6,
          ease: "easeInOut",
          repeat: Infinity,
        });
      },
    });
    return () => {
      settle.stop();
      idle?.stop();
    };
  }, [reduce, sway]);

  /* ---- 2. tilt + glare ----------------------------------------------- */
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 180, damping: 18 });
  const rotateY = useSpring(tiltY, { stiffness: 180, damping: 18 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(30);
  const glareOpacity = useSpring(0, { stiffness: 160, damping: 22 });
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(255 255 255 / 0.55), transparent 55%)`;

  /* ---- 3. throw ---------------------------------------------------- */
  const pullX = useMotionValue(0);
  const pullY = useMotionValue(0);
  const pullRotate = useSpring(useTransform(pullX, [-220, 220], [22, -22]), {
    stiffness: 200,
    damping: 12,
    mass: 0.6,
  });
  const rotate = useTransform(() => sway.get() + pullRotate.get());
  const y = pullY;
  const start = useRef<{ px: number; py: number; touch: boolean } | null>(null);

  // Resistance grows with distance, like a strap pulling back.
  const elastic = (d: number) => Math.sign(d) * Math.min(Math.abs(d) * 0.55, 260);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = {
      px: e.clientX - pullX.get() / 0.55,
      py: e.clientY - pullY.get() / 0.55,
      touch: e.pointerType === "touch",
    };
    tiltX.set(0);
    tiltY.set(0);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    pullX.set(elastic(e.clientX - start.current.px));
    if (!start.current.touch) pullY.set(elastic(e.clientY - start.current.py));
  };
  const release = () => {
    if (!start.current) return;
    start.current = null;
    const spring = { type: "spring", stiffness: 240, damping: 9, mass: 0.8 } as const;
    animate(pullX, 0, spring);
    animate(pullY, 0, spring);
  };

  const onCardMove = (e: React.PointerEvent<HTMLElement>) => {
    if (start.current || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    tiltY.set((px - 0.5) * 18);
    tiltX.set((0.5 - py) * 14);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };
  const onCardLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    glareOpacity.set(0);
  };

  return (
    <div className={cn("relative flex flex-col items-center", className)}>
      <motion.div
        className="relative flex flex-col items-center cursor-grab active:cursor-grabbing touch-pan-y select-none"
        onLostPointerCapture={release}
        onPointerCancel={release}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={release}
        // Pivot at the top of the strap, so a swing moves the card through
        // an arc instead of spinning it in place.
        style={{ x: pullX, y, rotate, transformOrigin: "50% -60%" }}
      >
        {/* Strap: runs up and fades out before it reaches the header or the
            headline. */}
        <div
          aria-hidden="true"
          className="absolute bottom-[calc(100%-6px)] left-1/2 -translate-x-1/2 w-7 h-14 lg:h-24 rounded-b-sm bg-signal shadow-[inset_-3px_0_0_rgb(0_0_0/0.12),inset_3px_0_0_rgb(255_255_255/0.18)] [mask-image:linear-gradient(to_top,#000_55%,transparent)]"
        />

        {/* Clip */}
        <div aria-hidden="true" className="relative z-10 -mb-3 flex flex-col items-center">
          <div className="h-5 w-9 rounded-t-md bg-gradient-to-b from-[#d9d7d0] to-[#9a978f] shadow-[inset_0_1px_0_rgb(255_255_255/0.7)]" />
          <div className="h-4 w-4 rounded-full border-[3px] border-[#a8a59d] bg-transparent -mt-1" />
        </div>

        {/* Card */}
        <div className="[perspective:900px]">
          <motion.figure
            className="relative w-[188px] sm:w-[264px] rounded-[22px] border border-border-hairline bg-surface-card p-3 shadow-[0_1px_0_rgb(255_255_255/0.7)_inset,0_40px_80px_-30px_rgb(13_13_12/0.45),0_10px_24px_-12px_rgb(13_13_12/0.25)] [transform-style:preserve-3d]"
            onPointerLeave={onCardLeave}
            onPointerMove={onCardMove}
            style={{ rotateX, rotateY }}
          >
            {/* Laminate glare, following the pointer. */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 rounded-[22px] mix-blend-soft-light"
              style={{ backgroundImage: glare, opacity: glareOpacity }}
            />

            {/* Punched slot the clip goes through. */}
            <div aria-hidden="true" className="mx-auto mb-3 h-2 w-12 rounded-full bg-surface-container shadow-[inset_0_1px_2px_rgb(0_0_0/0.18)]" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-surface-container">
              <Image
                alt={`${site.name} at DevFest Baroda, wearing a conference lanyard.`}
                className="object-cover object-[50%_30%] scale-[1.9] origin-[50%_32%] pointer-events-none"
                draggable={false}
                fill
                priority
                sizes="(min-width: 640px) 264px, 220px"
                src="/profile.png"
              />
            </div>

            <figcaption className="flex flex-col gap-1 px-1 pt-4">
              <span className="text-[1.5rem] leading-none font-semibold tracking-[-0.04em] text-text-primary">
                {site.name}
              </span>
              <span className="font-body-sm text-body-sm text-text-secondary">AI engineer, {site.location}</span>
            </figcaption>
          </motion.figure>
        </div>
      </motion.div>
    </div>
  );
}
