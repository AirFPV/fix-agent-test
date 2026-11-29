import { describe, it, expect } from "/tmp/rt/v.ts";
import { CREDIT_PACKS, analysesIn, creditsFromAnalyses, formatEur, packForPurchase, pricePerCredit } from "/home/claude/clarity-sight-bot/src/lib/credit-packs.ts";

describe("credit packs", () => {
  it("maps 25 credits to one analysis", () => {
    expect(analysesIn("check")).toBe(1);
    expect(analysesIn("credits_100")).toBe(4);
    expect(analysesIn("credits_300")).toBe(12);
    expect(creditsFromAnalyses(3)).toBe(75);
    expect(creditsFromAnalyses(-1)).toBe(0);
  });
  it("recognises only exact lookup key + amount in EUR", () => {
    expect(packForPurchase("lumsnap_credits_100_v1", 5900, "eur")).toBe("credits_100");
    expect(packForPurchase("lumsnap_credits_300_v1", 14900, "eur")).toBe("credits_300");
    expect(packForPurchase(CREDIT_PACKS.check.lookup, 1900, "eur")).toBe("check");
    expect(packForPurchase("lumsnap_credits_100_v1", 100, "eur")).toBeNull();
    expect(packForPurchase("lumsnap_credits_100_v1", 5900, "usd")).toBeNull();
    expect(packForPurchase("something_else", 5900, "eur")).toBeNull();
  });
  it("larger packs are cheaper per credit", () => {
    expect(pricePerCredit("check")).toBe(0.76);
    expect(pricePerCredit("credits_100")).toBe(0.59);
    expect(pricePerCredit("credits_300")).toBe(0.5);
    expect(formatEur(5900)).toBe("€59");
  });
});
