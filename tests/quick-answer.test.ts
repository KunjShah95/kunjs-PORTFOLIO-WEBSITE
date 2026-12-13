import { strict as assert } from "node:assert";
import { test } from "node:test";
import { essaysByDate } from "../lib/essays";

/**
 * AEO answer boxes (growth plan move 5) and number consistency (move 3)
 * for the essay archive, which tests/claims.test.ts does not scan.
 * Every essay must open with a 40-60 word quick answer, and no essay may
 * quote the retired GitHub floors (138+ / 67 public / 32 or 24 external).
 */
test("every essay carries a 40-60 word quick answer", () => {
  assert.ok(essaysByDate.length >= 31, "archive should hold every essay");
  for (const essay of essaysByDate) {
    assert.ok(essay.quickAnswer, essay.slug + " missing quickAnswer");
    const words = essay.quickAnswer.split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 40 && words <= 60, essay.slug + " quickAnswer is " + words + " words");
  }
});

test("no essay quotes retired GitHub floors", () => {
  const stale = /138\+|67 public|\b32 external\b|\b24 external\b/;
  for (const essay of essaysByDate) {
    const text = essay.excerpt + " " + (essay.quickAnswer ?? "") + " " + essay.body;
    assert.doesNotMatch(text, stale, essay.slug + " still quotes a retired floor");
  }
});
