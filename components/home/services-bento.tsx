"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  Count,
  Icon,
  Prompt,
  Caret,
  Stage,
  Window,
  useReducedMotion,
} from "@/components/stageshow/kit";
import type { Act } from "@/components/stageshow/kit";
import "./services-bento.css";

/*
 * What I build, as one ruled bento (Stageshow's `ruled-bento` recipe, on
 * paper instead of dark). One container, 1px rules, no gaps, mixed spans.
 *
 *   Tile    Span   Kind        The one thing                          Moves
 *   Agents  2 × 1  Hero UI     a run's success claims checked          rows print, the false count rolls to 3
 *                              against app state, the only window
 *   Edge    1 × 1  Stat        "100ms" on the device                   counts up once
 *   Route   1 × 1  Diagram     request, router, small and large lane   the lines draw, the small lane lights
 *   Search  2 × 1  Component   one answer with its cited sources       sources arrive, the eval line passes
 *   Stack   3 × 1  Collection  the tools the shipped systems use       rows drift apart
 *
 * Two of five tiles are UI, one window. No kind sits next to itself. Every
 * figure is a real one from site-data (3 of 4 false claims, under 100ms at
 * 98.7%, 65% API spend, a 20-question retrieval test, 14 shipped); the rows
 * inside the pictures are illustrative product UI.
 */

const STEP = 110;
const LEAD = 450;

type Beat = { on: boolean; done?: boolean };
const before: Beat = { on: false };
const after: Beat = { on: true, done: true };

const beat = (i: number) => async (a: Act<Beat>) => {
  await a.wait(LEAD + i * STEP);
  await a.set({ on: true });
  await a.wait(900);
  await a.set({ on: true, done: true });
};

function Tile({
  area,
  title,
  children,
  picture,
}: {
  area: string;
  title: ReactNode;
  children?: ReactNode;
  picture?: ReactNode;
}) {
  return (
    <div className={`sb-cell sb-cell--${area}`}>
      {title ? (
        <p className="sb-copy">
          {title} {children}
        </p>
      ) : (
        children
      )}
      {picture}
    </div>
  );
}

/** Measure the tile, not the page: a wide page can still hold a narrow tile. */
function usePictureWidth(initial = 340) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(initial);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => setWidth(node.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

function useInView<T extends Element>(delay: number) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        t = window.setTimeout(() => setSeen(true), delay);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, [delay]);
  return [ref, seen] as const;
}

/* ------------------------------------------------------------ Agents (hero) */

const CLAIMS = [
  { ok: true, claim: "signed in", state: "session row found" },
  { ok: false, claim: "invoice saved", state: "no row in invoices" },
  { ok: false, claim: "amount set", state: "amount is null" },
  { ok: false, claim: "email sent", state: "0 messages queued" },
] as const;

function Agents() {
  const [ref, width] = usePictureWidth(600);
  const wide = width >= 560;
  return (
    <Tile
      area="agents"
      picture={
        <div className="sb-picture sb-picture--agents" ref={ref}>
          <Stage<Beat>
            className="sb-stage"
            height={300}
            initial={before}
            play="once"
            poster={after}
            script={async (a) => {
              await a.wait(LEAD);
              await a.set({ on: true });
              await a.wait(1900);
              await a.set({ on: true, done: true });
            }}
            width={width}
          >
            {(s) => (
              <Window
                body={{ "data-crop": "" }}
                chrome="terminal"
                className="sb-term"
                data-done={s.done || undefined}
                data-on={s.on || undefined}
                lights="grey"
                title={wide ? "walkcast lab" : undefined}
              >
                <div className="ss-term sb-term__body">
                  <Prompt path="~/runs">check invoice-agent</Prompt>
                  <div className="sb-out dim" style={{ ["--i" as string]: 0 }}>
                    {wide ? "Checking 4 success claims against app state" : "Checking 4 claims"}
                  </div>
                  {CLAIMS.map((c, i) => (
                    <div
                      className="sb-out sb-claim"
                      key={c.claim}
                      style={{ ["--i" as string]: i + 1 }}
                    >
                      <span className={c.ok ? "ok" : "err"}>{c.ok ? "✓" : "✗"}</span>
                      <span className="sb-claim__name">{c.claim}</span>
                      {wide && <span className="dim">{c.state}</span>}
                    </div>
                  ))}
                  <div className="sb-out sb-verdict" style={{ ["--i" as string]: 5 }}>
                    <span className="sb-verdict__count">
                      <Count duration={700} value={s.done ? 3 : 0} />
                    </span>
                    <span>of 4 claims false</span>
                    <span className="dim">· run marked failed</span>
                  </div>
                  <Prompt className="sb-out" path="~/runs" style={{ ["--i" as string]: 6 }}>
                    <Caret />
                  </Prompt>
                </div>
              </Window>
            )}
          </Stage>
        </div>
      }
      title={<b>Agents that check their own work.</b>}
    >
      Every step is compared against your app&apos;s real data before it counts
      as done.
    </Tile>
  );
}

/* ------------------------------------------------------------- Edge (stat) */

function Edge() {
  const reduced = useReducedMotion();
  const [ref, seen] = useInView<HTMLDivElement>(LEAD + STEP);
  return (
    <Tile area="edge" title={null}>
      <div className="sb-stat" ref={ref}>
        <span className="sb-stat__lead">
          <Icon className="sb-bolt" filled name="bolt" size={16} />
          On the device, under
        </span>
        <span className="sb-stat__number">
          <Count duration={1300} value={seen || reduced ? 100 : 0} />
          <span className="sb-stat__unit">ms</span>
        </span>
        <span className="sb-stat__label">
          Railway defect detection on a Jetson, at 98.7% accuracy.
        </span>
      </div>
    </Tile>
  );
}

/* ---------------------------------------------------------- Route (diagram) */

function Route() {
  const [ref, width] = usePictureWidth();
  const h = 200;
  const x0 = 28;
  const xr = Math.round(width * 0.42);
  const x1 = width - 28;
  const node = { req: { x: x0, y: 100 }, router: { x: xr, y: 100 }, small: { x: x1, y: 56 }, large: { x: x1, y: 150 } };
  type P = { x: number; y: number };
  const edges: [P, P][] = [
    [node.req, node.router],
    [node.router, node.small],
    [node.router, node.large],
  ];
  const path = (a: P, b: P) => {
    const mx = (a.x + b.x) / 2;
    return `M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`;
  };
  return (
    <Tile
      area="route"
      picture={
        <div className="sb-picture sb-picture--route" ref={ref}>
          <Stage<Beat>
            className="sb-stage"
            height={h}
            initial={before}
            play="once"
            poster={after}
            script={beat(2)}
            width={width}
          >
            {(s) => (
              <div className="sb-route" data-done={s.done || undefined} data-on={s.on || undefined}>
                <svg aria-hidden className="sb-route__lines" height={h} width={width}>
                  {edges.map(([a, b], i) => (
                    <g key={i} style={{ ["--i" as string]: i }}>
                      <path className="sb-line" d={path(a, b)} />
                      <path
                        className={`sb-line sb-line--lit ${i === 2 ? "sb-line--quiet" : ""}`}
                        d={path(a, b)}
                        pathLength={1}
                      />
                    </g>
                  ))}
                </svg>
                <span className="sb-node" style={{ left: node.req.x, top: node.req.y }}>request</span>
                <span className="sb-node sb-node--hub" style={{ left: node.router.x, top: node.router.y }}>router</span>
                <span className="sb-node sb-node--end sb-node--lit" style={{ left: node.small.x, top: node.small.y }}>small model</span>
                <span className="sb-node sb-node--end" style={{ left: node.large.x, top: node.large.y }}>large model</span>
              </div>
            )}
          </Stage>
        </div>
      }
      title={<b>Small models for easy work.</b>}
    >
      Routing by difficulty cut one client&apos;s API spend 65%.
    </Tile>
  );
}

/* -------------------------------------------------------- Search (component) */

const SOURCES = [
  { n: 1, name: "leave-policy.pdf", where: "p. 4" },
  { n: 2, name: "handbook.md", where: "§ Time off" },
] as const;

function Search() {
  const [ref, width] = usePictureWidth(600);
  const wide = width >= 560;
  return (
    <Tile
      area="search"
      picture={
        <div className="sb-picture sb-picture--search" ref={ref}>
          <Stage<Beat>
            className="sb-stage"
            height={wide ? 236 : 262}
            initial={before}
            play="once"
            poster={after}
            script={beat(3)}
            width={width}
          >
            {(s) => (
              <div className="sb-answer" data-done={s.done || undefined} data-layout={wide ? "wide" : "compact"} data-on={s.on || undefined}>
                <p className="sb-answer__q">How many leave days carry over?</p>
                <p className="sb-answer__a">
                  Up to 10 unused days carry into the next{" "}
                  <span className="whitespace-nowrap">year<sup className="sb-cite">1</sup>,</span>{" "}
                  and they expire at the end of{" "}
                  <span className="whitespace-nowrap">March<sup className="sb-cite">2</sup>.</span>
                </p>
                <div className="sb-sources">
                  {SOURCES.map((src, i) => (
                    <span className="sb-source" key={src.n} style={{ ["--i" as string]: i }}>
                      <span className="sb-source__n">{src.n}</span>
                      {src.name}
                      <span className="sb-source__where">{src.where}</span>
                    </span>
                  ))}
                </div>
                <div className="sb-eval">
                  <span className="sb-eval__tick">✓</span>
                  {wide ? "retrieval eval · 20 questions · above the floor" : "eval · 20 questions · passed"}
                </div>
              </div>
            )}
          </Stage>
        </div>
      }
      title={<b>Answers that show their sources.</b>}
    >
      Search over your own documents, with a test in CI that fails the build
      if recall drops.
    </Tile>
  );
}

/* -------------------------------------------------------- Stack (collection) */

// Only tools listed in the projects' own stacks (lib/site-data.ts).
const ROWS = [
  ["Python", "FastAPI", "LangGraph", "PostgreSQL", "pgvector", "Next.js", "React", "Playwright", "Docker", "TypeScript"],
  ["Node.js", "Supabase", "Redis", "Celery", "vLLM", "llama.cpp", "TensorRT", "CUDA", "Tauri", "Prisma"],
  ["YOLOv8", "OpenCV", "LangChain", "ChromaDB", "Firebase", "gRPC", "Groq", "Gemini", "Cloudflare Workers", "Tailwind"],
];

function Stack({ shipped }: { shipped: number }) {
  return (
    <Tile
      area="stack"
      picture={
        <div className="sb-picture sb-picture--stack">
          <Stage<Beat>
            className="sb-stage"
            height={132}
            initial={before}
            play="once"
            poster={after}
            script={beat(4)}
            width={1200}
          >
            {(s) => (
              <div className="sb-rows" data-on={s.on || undefined}>
                {ROWS.map((row, r) => (
                  <div
                    className="sb-row"
                    key={r}
                    style={{ ["--dir" as string]: r % 2 ? 1 : -1, ["--off" as string]: `${[-40, -96, -12][r]}px` }}
                  >
                    {row.map((name) => (
                      <span className="sb-chip" key={name}>
                        {name}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </Stage>
        </div>
      }
      title={<b>Full-stack, then shipped.</b>}
    >
      {shipped} systems in front of real users, from the database to the
      deploy.
    </Tile>
  );
}

export function ServicesBento({ shipped }: { shipped: number }) {
  return (
    <div className="services-bento">
      <div className="sb-grid">
        <Agents />
        <Edge />
        <Route />
        <Search />
        <Stack shipped={shipped} />
      </div>
    </div>
  );
}
