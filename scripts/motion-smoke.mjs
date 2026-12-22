/**
 * Smoke test for the Motion refactor.
 *
 * The bundle work is easy to measure and easy to silently break behaviour, so
 * this asserts the things that actually have to keep working:
 *
 *   1. No console errors / page errors on any route (the `strict` LazyMotion
 *      guard throws if any component still reaches for the full `motion`).
 *   2. The header marks the current page and follows a client navigation, the
 *      hero reel swaps recordings, and the phone menu opens and closes.
 *   3. The projection-scoped pills on /projects and /skills still render.
 *   4. Content is actually painted (not a blank shell).
 *
 *   node scripts/motion-smoke.mjs [--base http://localhost:3210]
 */

import { chromium } from "playwright";

const args = process.argv.slice(2);
const i = args.indexOf("--base");
const BASE = i !== -1 && args[i + 1] ? args[i + 1] : "http://localhost:3000";

const ROUTES = ["/", "/open-source", "/projects", "/skills", "/experience", "/contact"];
const DESKTOP = { width: 1280, height: 900 };
const MOBILE = { width: 390, height: 844 };

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "  PASS" : "  FAIL"}  ${name}${detail ? ` - ${detail}` : ""}`);
  if (!ok) failures++;
};

const browser = await chromium.launch();

/** Collects console errors and uncaught exceptions for one page. */
async function open(viewport) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const errors = [];
  const failed = [];
  page.on("console", (m) => {
    // Network failures are asserted via `failed`, which has the URL. Chrome
    // logs those as a bare "Failed to load resource" with no URL attached, so
    // keeping them here too would just duplicate the check.
    if (m.type() === "error" && !/Failed to load resource/.test(m.text())) {
      errors.push(m.text());
    }
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("response", (r) => {
    // Vercel's analytics scripts only exist on a deployed host, so they 404
    // under `next start` regardless of the code under test.
    if (r.status() >= 400 && !r.url().includes("/_vercel/")) {
      failed.push(`${r.status()} ${r.url()}`);
    }
  });
  return { context, page, errors, failed };
}

const pillBox = (page, selector) =>
  page.locator(selector).first().boundingBox().catch(() => null);

// ---------------------------------------------------------------------------
console.log(`\ndesktop ${DESKTOP.width}x${DESKTOP.height}`);
{
  const { context, page, errors, failed } = await open(DESKTOP);
  const notFound = new Set();
  for (const route of ROUTES) {
    errors.length = 0;
    failed.length = 0;
    await page.goto(`${BASE}${route}`, { waitUntil: "load", timeout: 60000 });
    await page.waitForTimeout(600);
    check(`no errors on ${route}`, errors.length === 0 && failed.length === 0, [...errors, ...failed].slice(0, 2).join(" | "));
    failed.forEach((f) => notFound.add(f));

    const text = await page.locator("main").first().innerText().catch(() => "");
    check(`${route} renders content`, text.trim().length > 120, `${text.trim().length} chars`);
  }
  if (notFound.size) {
    console.log(`  note  unexpected failures:`);
    [...notFound].slice(0, 5).forEach((f) => console.log(`        ${f}`));
  }

  // The current page is marked in the header and follows a client navigation.
  await page.goto(`${BASE}/projects`, { waitUntil: "load" });
  const CURRENT = "nav[aria-label='Primary'] a[aria-current='page']";
  check("header marks Work on /projects", (await page.locator(CURRENT).innerText()) === "Work");
  await page.locator("nav[aria-label='Primary'] a", { hasText: "Experience" }).first().click();
  await page.waitForURL("**/experience", { timeout: 30000 });
  check("header mark follows a navigation", (await page.locator(CURRENT).innerText()) === "Experience");

  // Hero reel: a tab click swaps the recording in the window.
  // Waits for load, not idle: prefetches cancelled by leaving the last page are
  // never reported as finished, so the network can look busy forever.
  await page.goto(`${BASE}/`, { waitUntil: "load" });
  await page.waitForTimeout(800);
  await page.getByRole("tab", { name: "Estate360" }).click();
  check(
    "hero tab swaps the recording",
    (await page.locator("[role='tabpanel'][data-state='active'] video source:not([media])").first().getAttribute("src")) === "/videos/estate360.webm"
  );

  await page.waitForTimeout(1500);
  check(
    "the swapped recording plays",
    await page.locator("[role='tabpanel'][data-state='active'] video").first().evaluate((v) => !v.paused && v.currentTime > 0)
  );

  // Filter pills sit directly in the filter rail and must track the selection.
  await page.goto(`${BASE}/projects`, { waitUntil: "load" });
  await page.waitForTimeout(800);
  const PROJ_PILL = "div[aria-label='Filter projects'] > span[aria-hidden='true']";
  check("project filter pill renders", (await page.locator(PROJ_PILL).count()) > 0);
  const projBefore = await pillBox(page, PROJ_PILL);
  await page.locator("div[aria-label='Filter projects'] button").nth(1).click();
  await page.waitForTimeout(900);
  const projAfter = await pillBox(page, PROJ_PILL);
  check(
    "project filter pill moves on filter change",
    !!projBefore && !!projAfter && Math.abs(projAfter.x - projBefore.x) > 4,
    projBefore && projAfter ? `x ${Math.round(projBefore.x)} -> ${Math.round(projAfter.x)}` : "pill missing"
  );

  await page.goto(`${BASE}/skills`, { waitUntil: "load" });
  await page.waitForTimeout(800);
  const STACK_PILL = "div[aria-label='Filter stack by discipline'] > span[aria-hidden='true']";
  check("stack filter pill renders", (await page.locator(STACK_PILL).count()) > 0);
  const stackBefore = await pillBox(page, STACK_PILL);
  await page.locator("div[aria-label='Filter stack by discipline'] [role='radio']").nth(1).click();
  await page.waitForTimeout(900);
  const stackAfter = await pillBox(page, STACK_PILL);
  check(
    "stack filter pill moves on filter change",
    !!stackBefore && !!stackAfter && Math.abs(stackAfter.x - stackBefore.x) > 4,
    stackBefore && stackAfter ? `x ${Math.round(stackBefore.x)} -> ${Math.round(stackAfter.x)}` : "pill missing"
  );

  await context.close();
}

// ---------------------------------------------------------------------------
console.log(`\nmobile ${MOBILE.width}x${MOBILE.height}`);
{
  const { context, page, errors } = await open(MOBILE);
  await page.goto(`${BASE}/projects`, { waitUntil: "load", timeout: 60000 });
  await page.waitForTimeout(800);
  check("no errors on mobile", errors.length === 0, errors.slice(0, 2).join(" | "));

  // Menu: opens, closes on Escape with focus back on its button, navigates.
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.click();
  check("menu opens", await page.getByRole("dialog").isVisible());
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "detached", timeout: 3000 }).catch(() => {});
  check("Escape closes the menu", (await page.getByRole("dialog").count()) === 0);
  check("focus returns to the menu button", await trigger.evaluate((el) => el === document.activeElement));
  await trigger.click();
  await page.getByRole("dialog").getByRole("link", { name: "Experience" }).click();
  await page.waitForURL("**/experience", { timeout: 30000 });
  await page.getByRole("dialog").waitFor({ state: "detached", timeout: 3000 }).catch(() => {});
  check("menu closes after navigating", (await page.getByRole("dialog").count()) === 0);
  await context.close();
}

await browser.close();
console.log(`\n${failures === 0 ? "ALL CHECKS PASSED" : `${failures} CHECK(S) FAILED`}\n`);
process.exit(failures === 0 ? 0 : 1);
