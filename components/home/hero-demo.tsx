"use client";

import { useState, useSyncExternalStore } from "react";
import { Button, Stage, Window } from "@/components/stageshow/kit";
import type { Act } from "@/components/stageshow/kit";
import "./hero-demo.css";

/*
 * The hero's proof, as a StageShow scene: an agent sends an invoice, the app
 * says it went, and the record says it never did. One window, one cursor, one
 * story. Plays once and holds; reduced motion gets the last frame.
 */

type Scene = { sent: boolean; checked: boolean };
const start: Scene = { sent: false, checked: false };
const end: Scene = { sent: true, checked: true };

async function script(a: Act<Scene>) {
  await a.wait(700);
  await a.click("send");
  await a.set({ sent: true });
  await a.wait(1500);
  await a.move("status", { duration: 700 });
  await a.set({ checked: true });
}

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
          width={540}
          height={372}
          compact={{ below: 440, width: 340, height: 452 }}
          initial={start}
          poster={end}
          script={script}
          play="once"
          fill
          theme={theme}
          accent="#c2410c"
          cursor={{ at: { wide: { x: 430, y: 330 }, compact: { x: 290, y: 420 } } }}
          tokens={{
            "--ss-font": "var(--font-sans), system-ui, sans-serif",
            "--ss-mono": "var(--font-mono), monospace",
            // The address bar uses the faint grey; keep it readable.
            "--ss-text-faint": theme === "dark" ? "#a6a6ab" : "#66666a",
          }}
        >
          {(s, _rect, layout) => (
            <Window url="billing.app/invoices/1042" className="hd-window">
              <div className="hd" data-layout={layout}>
                <div className="hd-record">
                  <p className="hd-title">Invoice 1042</p>
                  <dl>
                    <div><dt>Customer</dt><dd>Northwind Traders</dd></div>
                    <div><dt>Amount</dt><dd>₹48,000</dd></div>
                    <div data-target="status" data-flag={s.checked || undefined}>
                      <dt>Status</dt>
                      <dd>Draft</dd>
                    </div>
                  </dl>
                  <Button data-target="send" size="large" variant="primary">
                    {s.sent ? "Sent" : "Send invoice"}
                  </Button>
                </div>
                <div className="hd-log">
                  <p className="hd-title">Run log</p>
                  <p>agent: open invoice 1042</p>
                  <p data-show={s.sent || undefined}>agent: click &quot;Send invoice&quot;</p>
                  <p data-show={s.sent || undefined}>agent: <b>success, invoice sent</b></p>
                  <p data-show={s.checked || undefined} data-fail>database: status = draft</p>
                  <p data-show={s.checked || undefined} data-fail>result: false success</p>
                </div>
              </div>
            </Window>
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
