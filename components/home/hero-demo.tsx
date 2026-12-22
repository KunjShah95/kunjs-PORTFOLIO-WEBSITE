"use client";

import { useState, useSyncExternalStore } from "react";
import { Badge, Button, Roll, Stage, Text, Bar, Window } from "@/components/stageshow/kit";
import type { Act } from "@/components/stageshow/kit";
import "./hero-demo.css";

/*
 * The hero's proof, as a StageShow scene: an agent sends an invoice, the app
 * says it went, and the record says it never did. The invoice runs off the
 * bottom of the well; the check arrives over its corner carrying the verdict.
 * Plays once and holds; reduced motion gets the last frame.
 */

type Scene = { sent: boolean; checked: boolean };
const start: Scene = { sent: false, checked: false };
const end: Scene = { sent: true, checked: true };

async function script(a: Act<Scene>) {
  await a.wait(700);
  await a.click("send");
  await a.set({ sent: true });
  await a.wait(1600);
  // Rest beside the badge, so the pointer never covers the word it proves.
  const status = a.rect("status");
  await a.move({ x: status.x + status.width + 14, y: status.y + status.height / 2 }, { duration: 700 });
  await a.set({ checked: true });
}

const lines = [
  ["Site audit", "₹24,000"],
  ["API integration", "₹24,000"],
] as const;

/** The scene follows the site's theme toggle, read from <html data-theme>. */
function subscribeTheme(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

export function HeroDemo() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    () => (document.documentElement.dataset.theme === "light" ? "light" : "dark"),
    () => "dark" as const,
  );
  const [take, setTake] = useState(0);

  return (
    <figure className="min-w-0">
      <div className="overflow-x-clip" role="img" aria-label="An agent reports that an invoice was sent. The database shows it is still a draft.">
        <Stage<Scene>
          key={take}
          width={600}
          height={420}
          compact={{ below: 460, width: 350, height: 410 }}
          initial={start}
          poster={end}
          script={script}
          play="once"
          fill
          theme={theme}
          accent="#c2410c"
          cursor={{ at: { wide: { x: 400, y: 190 }, compact: { x: 220, y: 200 } } }}
          tokens={{
            "--ss-font": "var(--font-sans), system-ui, sans-serif",
            "--ss-mono": "var(--font-mono), monospace",
            // The address bar uses the faint grey; keep it readable.
            "--ss-text-faint": theme === "dark" ? "#a6a6ab" : "#66666a",
          }}
        >
          {(s, _rect, layout) => (
            <div className="hd" data-layout={layout}>
              <Window url="localhost:3000/invoices/1042" className="hd-window">
                <div className="hd-page">
                  <div className="hd-head">
                    <div>
                      <div className="hd-title">
                        <Text>Invoice 1042</Text>
                        <Badge data-target="status" tone={s.checked ? "danger" : "neutral"}>Draft</Badge>
                      </div>
                      <Text className="hd-sub">Northwind Traders, ₹48,000</Text>
                    </div>
                    <Button data-target="send" size="large" variant="primary">
                      {s.sent ? "Sent" : layout === "compact" ? "Send" : "Send invoice"}
                    </Button>
                  </div>
                  <div className="hd-lines">
                    {lines.map(([item, amount]) => (
                      <div className="hd-line" key={item}>
                        <Text>{item}</Text>
                        <Text>{amount}</Text>
                      </div>
                    ))}
                    {[112, 96, 128, 84].map((w) => (
                      <div className="hd-line" key={w}>
                        <Bar h={7} tone={2} w={w} />
                        <Bar h={7} tone={2} w={44} />
                      </div>
                    ))}
                  </div>
                </div>
              </Window>

              <div className="hd-check" data-show={s.sent || undefined}>
                <div className="hd-check-row">
                  <Text className="hd-key">Agent says</Text>
                  <Text className="hd-said">Invoice sent</Text>
                </div>
                <div className="hd-check-row" data-fail={s.checked || undefined}>
                  <Text className="hd-key">Database says</Text>
                  <span><Roll>{s.checked ? "Still a draft" : "Checking"}</Roll></span>
                </div>
                <div className="hd-verdict" data-show={s.checked || undefined}>
                  <Roll delay={300}>{s.checked ? "False success. The run fails." : "Comparing the two"}</Roll>
                </div>
              </div>
            </div>
          )}
        </Stage>
      </div>
      <figcaption className="mt-3 flex items-start justify-between gap-4 font-body-sm text-[13px] leading-5 text-text-muted">
        <span>A staged example of the failure Walkcast Lab is built to catch.</span>
        <button className="link-dots shrink-0 hover:text-text-primary motion-reduce:hidden" onClick={() => setTake((t) => t + 1)} type="button">
          Replay
        </button>
      </figcaption>
    </figure>
  );
}
