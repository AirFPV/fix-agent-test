import { describe, it, expect } from "/tmp/rt/v.ts";
import { canonicalEmail, claimAllowed, generateReferralCode, isReferralCheckAmount, normalizeReferralCode, referralLink } from "/home/claude/clarity-sight-bot/src/lib/referrals.ts";

const now = Date.parse("2026-11-20T12:00:00Z");
const base = { referrerId: "a", referredId: "b", referrerEmail: "julian@x.com", referredEmail: "friend@y.com", referredCreatedAt: "2026-11-19T12:00:00Z", alreadyReferred: false, hasPaidBefore: false, now };

describe("referrals", () => {
  it("generates readable codes that pass normalisation", () => {
    let i = 0; const seq = [0, 0.5, 0.99, 0.1, 0.2, 0.3, 0.4, 0.6];
    const code = generateReferralCode(() => seq[i++ % seq.length]!);
    expect(code).toMatch(/^[A-Z2-9]{8}$/);
    expect(normalizeReferralCode(` ${code.toLowerCase()} `)).toBe(code);
    expect(normalizeReferralCode("ab")).toBeNull();
    expect(normalizeReferralCode("<script>")).toBeNull();
  });
  it("canonicalises gmail dots and plus tags", () => {
    expect(canonicalEmail("J.U.Lian+test@GoogleMail.com")).toBe("julian@gmail.com");
    expect(canonicalEmail("a+b@icloud.com")).toBe("a@icloud.com");
    expect(canonicalEmail("a.b@icloud.com")).toBe("a.b@icloud.com");
  });
  it("allows a fresh friend and blocks abuse", () => {
    expect(claimAllowed(base)).toEqual({ ok: true });
    expect(claimAllowed({ ...base, referrerId: null })).toMatchObject({ reason: "invalid_code" });
    expect(claimAllowed({ ...base, referredId: "a" })).toMatchObject({ reason: "self" });
    expect(claimAllowed({ ...base, referredEmail: "julian+2@x.com" })).toMatchObject({ reason: "self" });
    expect(claimAllowed({ ...base, referredCreatedAt: "2026-11-01T00:00:00Z" })).toMatchObject({ reason: "too_old" });
    expect(claimAllowed({ ...base, hasPaidBefore: true })).toMatchObject({ reason: "existing_customer" });
    expect(claimAllowed({ ...base, alreadyReferred: true })).toMatchObject({ reason: "already_referred" });
  });
  it("accepts only the exact 20 % referral price for a check", () => {
    expect(isReferralCheckAmount(1900, 1520, 380, 1900)).toBe(true);
    expect(isReferralCheckAmount(1900, 0, 1900, 1900)).toBe(false);
    expect(isReferralCheckAmount(1900, 1000, 900, 1900)).toBe(false);
    expect(isReferralCheckAmount(900, 720, 180, 1900)).toBe(false);
  });
  it("builds share links", () => {
    expect(referralLink("https://lumsnap.com/", "ABCDEFGH")).toBe("https://lumsnap.com/r/ABCDEFGH");
  });
});
