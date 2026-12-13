import { strict as assert } from "node:assert";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import {
  systemCounts,
  contributions,
  engagements,
  githubClaimFloors,
  hackathons,
  impactMetrics,
  metrics,
  projects,
  services,
} from "../lib/site-data";
import { resolveClaims } from "../lib/github";

/**
 * Claim consistency.
 *
 * Every number on this site is a promise to a reader, and a promise that
 * contradicts itself is worse than no promise. These tests pin the claims to
 * the data that backs them, so a copy edit cannot quietly turn "merged" into
 * "proposed" or invent a hackathon that never happened.
 *
 * The counts here were verified against the GitHub API and the project data.
 * When a real count changes, update the expectation *and* the copy together.
 */

const ROOT = join(import.meta.dirname, "..");
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

/** Every string the site can publish, in one place, so a claim cannot hide. */
const published = [
  { file: "lib/site-data.ts", text: read("lib/site-data.ts") },
  { file: "app/page.tsx", text: read("app/page.tsx") },
  { file: "app/about/page.tsx", text: read("app/about/page.tsx") },
  { file: "app/open-source/page.tsx", text: read("app/open-source/page.tsx") },
  { file: "public/llms.txt", text: read("public/llms.txt") },
  { file: "public/llms-full.txt", text: read("public/llms-full.txt") },
  { file: "public/pricing.md", text: read("public/pricing.md") },
  { file: "public/services.md", text: read("public/services.md") },
  { file: "public/ai.txt", text: read("public/ai.txt") },
  { file: "public/.well-known/ai.txt", text: read("public/.well-known/ai.txt") },
  { file: "app/layout.tsx", text: read("app/layout.tsx") },
  { file: "app/experience/page.tsx", text: read("app/experience/page.tsx") },
  { file: "app/projects/page.tsx", text: read("app/projects/page.tsx") },
  { file: "components/projects/projects-browser.tsx", text: read("components/projects/projects-browser.tsx") },
];

/* --------------------------------------------------------------- upstream */

/**
 * The site names specific upstream projects as merged work. Only OWASP and
 * Microsoft have merged pull requests; the ollama/ollama contribution is a
 * closed-unmerged proposal and an open issue. Presenting a proposal as merged
 * work is the single most damaging thing this site could do, because a
 * reviewer can check it in one click.
 */
test("merged-upstream claims only name projects with merged PRs", () => {
  const mergedUpstream = ["OWASP", "microsoft"];
  for (const { file, text } of published) {
    // "Ollama" may still appear as a tool in a stack list, or as a proposal.
    // It may not appear in a sentence that claims merged work.
    const claimsMerged = text.match(
      /[^.\n]*\b(Ollama|ollama)\b[^.\n]*\b(merged|Merged)\b[^.\n]*/g,
    );
    for (const claim of claimsMerged ?? []) {
      const ok = mergedUpstream.some((name) => claim.includes(name));
      assert.ok(
        ok,
        `${file} claims Ollama work is merged: "${claim.trim()}" — the ollama contribution is a proposal, not merged work.`,
      );
    }
  }
});
test("the ollama contribution is recorded as a proposal, not a merge", () => {
  const ollama = contributions.find((c) => c.org === "ollama/ollama");
  assert.ok(ollama, "the ollama contribution should still be listed");
  assert.notEqual(
    ollama.kind,
    "merged",
    "the ollama/ollama pull request was closed unmerged; it must not be recorded as merged.",
  );
});

/* ------------------------------------------------------------- consistency */

test("hackathon finals count matches the data everywhere", () => {
  const finalists = hackathons.filter((h) => h.placement === "Finalist").length;
  assert.equal(finalists, 4, "the data holds four finalist placements");

  for (const { file, text } of published) {
    const wrong = text.match(/(\d+)\s+hackathon finals/gi) ?? [];
    for (const claim of wrong) {
      const value = Number(claim.match(/\d+/)?.[0]);
      assert.equal(
        value,
        finalists,
        `${file} says "${claim.trim()}" but the data has ${finalists} finals.`,
      );
    }
  }
});

test("the issues-resolved count matches the data everywhere", () => {
  const issues = impactMetrics.find((m) => m.label === "Issues Resolved");
  assert.ok(issues, "impactMetrics should carry an issues-resolved figure");

  for (const { file, text } of published) {
    const wrong = text.match(/(\d+)\s+issues(?:\s+resolved)?/gi) ?? [];
    for (const claim of wrong) {
      const value = Number(claim.match(/\d+/)?.[0]);
      assert.equal(
        value,
        Number(issues.value),
        `${file} says "${claim.trim()}" but impactMetrics says ${issues.value}.`,
      );
    }
  }
});

test("every project marked as having a demo actually has one", () => {
  for (const project of projects) {
    if (project.status.toLowerCase().includes("live")) {
      assert.ok(
        project.demo,
        `${project.slug} is marked "${project.status}" but has no demo URL.`,
      );
    }
  }
});

test("contribution links point at pull requests that exist", () => {
  for (const contribution of contributions) {
    assert.match(
      contribution.url,
      /^https:\/\/github\.com\/[^/]+\/[^/]+\/(pull|issues)/,
      `${contribution.org} has a link that is not a GitHub PR or issue URL.`,
    );
  }
});

test("a merged contribution links to a pull request, not an issue", () => {
  for (const contribution of contributions) {
    if (contribution.kind === "merged") {
      assert.match(
        contribution.url,
        /\/pull\//,
        `${contribution.org} is recorded as merged but links to an issue.`,
      );
    }
  }
});

/* ------------------------------------------------------------------ shape */

test("every service carries a proof line", () => {
  for (const service of services) {
    assert.ok(service.proof?.trim(), `service "${service.title}" has no proof.`);
  }
});

test("every engagement path carries at least three proof lines", () => {
  for (const engagement of engagements) {
    assert.ok(
      engagement.proof.length >= 3,
      `engagement "${engagement.audience}" has fewer than three proof lines.`,
    );
  }
});

test("the static PR metric is a lower bound, never a contradiction", () => {
  const prMetric = metrics.find((m) => m.label === "Merged PRs");
  assert.ok(prMetric, "metrics should carry a merged-PR figure");
  // The home page shows the live count next to this one, so the static value
  // has to be a floor that the live count can exceed, never a rival number.
  assert.match(
    prMetric.value,
    /^\d+\+$/,
    "the static merged-PR figure should be a floor ('60+'), not a rival exact count.",
  );
});

/**
 * The bug this guards against: /open-source advertised "60 merged pull
 * requests ... 24 external codebases" in its metadata while the page body,
 * reading GitHub live, said 67 and 25. A reader could catch the contradiction
 * in one click, and search snippets kept quoting the older number for weeks.
 *
 * Every static surface now derives from `githubClaimFloors`, and
 * `npm run sync:github` refreshes those floors. This test fails the moment a
 * hardcoded literal creeps back in.
 */
test("every published GitHub count matches the verified floors", () => {
  const prs = `${githubClaimFloors.mergedPullRequests}`;
  const issues = `${githubClaimFloors.resolvedIssues}`;
  const repos = `${githubClaimFloors.externalRepos}`;

  /**
   * Sentence shapes that quote the owner-wide totals. A project description
   * saying "10+ merged PRs" is a claim about that project, not about this
   * body of work, so the patterns stay narrow on purpose.
   */
  const PR_PATTERNS = [
    /\b(\d+)\+? merged pull requests\b/,
    /\b(\d+)\+? pull requests merged\b/,
    /\b(\d+)\+? merged open-source (?:PR|pull request)/,
    /\b(\d+)\+? merged OSS PRs?\b/,
    /\b(\d+)\+? merged PRs, \d+ issues\b/,
    /\b(\d+)\+? merged PRs across\b/,
    /\b(\d+) PRs merged across\b/,
    // How "60+ pull requests went into projects I don't own" slipped past.
    /\b(\d+)\+? (?:merged )?pull requests (?:went|merged) into\b/,
  ];
  const REPO_PATTERN =
    /\b(\d+)\+? (?:external (?:repos|repositories|codebases|projects|externals)|codebases|repositories|repos)\b/;
  const ISSUE_PATTERNS = [
    /\b(\d+) (?:resolved )?issues\b/,
    /\b(\d+) resolved issues\b/,
  ];

  const check = (file: string, line: string, pattern: RegExp, expected: string) => {
    const match = line.match(pattern);
    if (!match) return;
    assert.equal(
      match[1],
      expected,
      `${file} quotes "${match[0].trim()}" but the verified floor is ${expected}. Run npm run sync:github.`,
    );
  };

  for (const { file, text } of published) {
    for (const line of text.split("\n")) {
      // Essay titles and excerpts quote the count the essay was written with.
      if (/kunjshah\.in\/writing\//.test(line)) continue;

      for (const pattern of PR_PATTERNS) check(file, line, pattern, prs);
      check(file, line, REPO_PATTERN, repos);
      for (const pattern of ISSUE_PATTERNS) check(file, line, pattern, issues);
    }
  }
});

test("the generated services file is in sync with the source data", () => {
  const servicesMd = read("public/services.md");
  for (const engagement of engagements) {
    assert.ok(
      servicesMd.includes(engagement.audience),
      `public/services.md is missing the "${engagement.audience}" path — regenerate it with npm run gen:services.`,
    );
  }
});

/**
 * An outside audit found the site quoting "17-plus shipped" on most pages and
 * "18 systems shipped" on /projects, and merged PRs as 60+, 67 and 138+. The
 * numbers now come from `systemCounts` and `githubClaimFloors`; these tests
 * keep every published surface on them.
 */
test("system counts match the project data everywhere", () => {
  const { built, shipped } = systemCounts;
  assert.ok(shipped <= built);
  const SHIPPED = [/\b(\d+)\+? (?:systems |projects )?shipped\b/i, /\b(\d+)\+? shipped (?:AI )?(?:systems|projects)\b/i];
  const BUILT = [/\b(\d+)\+? systems built\b/i, /\b(\d+) case studies\b/i];
  for (const { file, text } of published) {
    for (const line of text.split("\n")) {
      if (/kunjshah\.in\/writing\//.test(line)) continue;
      assert.doesNotMatch(line, /\b1[0-9]\+ (?:shipped |delivered )?(?:systems|projects)\b/, `${file}: "N+" system counts are retired; use systemCounts.`);
      for (const pattern of SHIPPED) {
        const m = line.match(pattern);
        if (m) assert.equal(Number(m[1]), shipped, `${file} says "${m[0]}" but ${shipped} projects are shipped.`);
      }
      for (const pattern of BUILT) {
        const m = line.match(pattern);
        if (m) assert.equal(Number(m[1]), built, `${file} says "${m[0]}" but there are ${built} case studies.`);
      }
    }
  }
});

test("the total merged-PR figure always carries the public count", () => {
  const total = `${githubClaimFloors.mergedPullRequests}`;
  const pub = `(${githubClaimFloors.publicMergedPullRequests} public)`;
  for (const { file, text } of published) {
    if (!file.startsWith("public/")) continue;
    for (const line of text.split("\n")) {
      if (/kunjshah\.in\/writing\//.test(line)) continue;
      for (const m of line.matchAll(/\(\d+ public\)/g)) {
        assert.equal(m[0], pub, `${file} quotes ${m[0]}; the verified floor is ${pub}. Run npm run sync:github.`);
      }
      if (new RegExp(`\\b${total}\\+? (?:merged )?PRs|\\b${total}\\+? merged`).test(line)) {
        assert.ok(line.includes(pub), `${file} quotes the ${total} total without "${pub}": ${line.slice(0, 120)}`);
      }
    }
  }
});

test("merges into private repos are never called open source", () => {
  for (const { file, text } of published) {
    for (const line of text.split("\n")) {
      if (/kunjshah\.in\/writing\//.test(line)) continue;
      assert.doesNotMatch(
        line,
        /\b(?:\$\{githubClaimFloorsLabel\(\)\}|\d+\+?) (?:merged )?(?:open-source|OSS) (?:PRs|pull requests)/,
        `${file}: most merges are into private client repos; say "merged PRs", not "open-source PRs".`,
      );
    }
  }
});

/**
 * The contradiction an outside review caught on the home page: the hero
 * stat read the raw live total, and an unauthenticated GitHub request can
 * only see public merges, so it rendered the public subset (74) as the
 * total while every static surface said 138+. `resolveClaims` floors both
 * numbers and clamps the subset to the total, which is the invariant the
 * home page now renders through.
 */
test("resolveClaims floors a token-less subset instead of contradicting the floors", () => {
  const resolved = resolveClaims({
    mergedPullRequests: 74,
    publicPullRequests: 74,
    resolvedIssues: null,
    externalRepos: 24,
    fetchedAt: new Date().toISOString(),
  });
  assert.equal(resolved.mergedPullRequests, githubClaimFloors.mergedPullRequests);
  assert.ok(resolved.publicPullRequests >= githubClaimFloors.publicMergedPullRequests);
  assert.ok(
    resolved.publicPullRequests <= resolved.mergedPullRequests,
    "the public subset must never exceed the total it is a subset of",
  );
  assert.equal(resolved.externalRepos, githubClaimFloors.externalRepos);
});

test("resolveClaims keeps a live total that has grown past the floor", () => {
  const resolved = resolveClaims({
    mergedPullRequests: githubClaimFloors.mergedPullRequests + 36,
    publicPullRequests: githubClaimFloors.publicMergedPullRequests + 16,
    resolvedIssues: githubClaimFloors.resolvedIssues + 5,
    externalRepos: githubClaimFloors.externalRepos + 4,
    fetchedAt: new Date().toISOString(),
  });
  assert.equal(resolved.mergedPullRequests, githubClaimFloors.mergedPullRequests + 36);
  assert.equal(resolved.publicPullRequests, githubClaimFloors.publicMergedPullRequests + 16);
});

test("case-study deep dives are well-formed", () => {
  for (const project of projects) {
    const deep = project.deepDive;
    if (!deep) continue;
    for (const table of deep.results ?? []) {
      for (const row of table.rows) {
        assert.equal(row.length, table.columns.length, `${project.slug}: a row in "${table.caption}" has ${row.length} cells for ${table.columns.length} columns`);
      }
    }
    if (deep.reproduce) {
      assert.ok(project.github && deep.reproduce.source.startsWith(project.github), `${project.slug}: reproduce source should point into its own repo`);
    }
  }
});
