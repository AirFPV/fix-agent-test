import { describe, it, expect } from "/tmp/rt/v.ts";
import { buildResult, normalizeFreeCheckDomain, teaserExcerpt, FREE_CHECK_MESSAGES } from "/home/claude/clarity-sight-bot/src/lib/free-check.ts";

describe("free check", () => {
  it("normalises domains like the landing form", () => {
    expect(normalizeFreeCheckDomain(" https://www.LumSnap.com/pricing?x=1 ")).toBe("lumsnap.com");
    expect(normalizeFreeCheckDomain("localhost")).toBeNull();
    expect(normalizeFreeCheckDomain("http://127.0.0.1")).toBeNull();
    expect(normalizeFreeCheckDomain(42)).toBeNull();
  });
  it("shows only the first answer excerpt", () => {
    const r = buildResult("x.com", "X", [
      { question: "Which tools are best for A?", mentioned: true, text: "**X** is great. [Source](https://x.com)", sources: 2 },
      { question: "Which tools are best for B?", mentioned: false, text: "Y and Z.", sources: 1 },
      { question: "Which tools are best for C?", mentioned: false, text: "Z.", sources: 0 },
    ], new Date("2026-11-21T00:00:00Z"));
    expect(r.mentions).toBe(1);
    expect(r.total).toBe(3);
    expect(r.answers[0]!.excerpt).toBe("X is great. Source");
    expect(r.answers[1]!.excerpt).toBeNull();
    expect(r.answers[2]!.excerpt).toBeNull();
  });
  it("shortens long excerpts", () => {
    const t = teaserExcerpt("word ".repeat(300));
    expect(t.length).toBeLessThan(430);
    expect(t.endsWith("…")).toBe(true);
  });
  it("has a message for every error", () => {
    for (const k of ["invalid_domain", "disabled", "daily_cap", "ip_limit", "in_progress", "unreadable", "no_questions", "failed"] as const) expect(FREE_CHECK_MESSAGES[k].length > 10).toBe(true);
  });
});
