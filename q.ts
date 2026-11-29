import { describe, it, expect } from "/tmp/rt/v.ts";
import { encodeQr } from "/home/claude/clarity-sight-bot/src/lib/qr.ts";

// Decoding was verified with OpenCV's QR reader for versions 1–10 and all ECC levels
// (including the centre logo plate). These tests pin the structure.
describe("QR encoder", () => {
  it("encodes an invite link as version 4 with ECC H", () => {
    const m = encodeQr("https://lumsnap.com/r/K7QX2MPA", "H");
    expect(m.length).toBe(33);
    expect(m.every((row) => row.length === 33)).toBe(true);
  });
  it("draws the three finder patterns and timing lines", () => {
    const m = encodeQr("https://lumsnap.com/r/ABCDEFGH", "H");
    const n = m.length;
    for (const [x0, y0] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
      for (let i = 0; i < 7; i++) {
        expect(m[y0!]![x0! + i]).toBe(true);
        expect(m[y0! + 6]![x0! + i]).toBe(true);
      }
      expect(m[y0! + 3]![x0! + 3]).toBe(true);
      expect(m[y0! + 1]![x0! + 1]).toBe(false);
    }
    for (let i = 8; i < n - 8; i++) expect(m[6]![i]).toBe(i % 2 === 0);
    expect(m[n - 8]![8]).toBe(true); // dark module
  });
  it("is deterministic and rejects oversized input", () => {
    expect(encodeQr("hello", "M")).toEqual(encodeQr("hello", "M"));
    expect(() => encodeQr("x".repeat(400), "H")).toThrow();
  });
});
