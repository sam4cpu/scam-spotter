import { describe, test, expect } from "vitest";
import { LEVELS } from "./levels";
import { REASONS } from "./reasons";

const FIELDS = [
  "id", "sender", "subject", "body", "links", "isScam",
  "correctReason", "difficulty", "summary", "consequence", "safeReply",
];

describe.each(LEVELS)("$title content", (level) => {
  test("has exactly 10 emails: 6 scams and 4 genuine", () => {
    expect(level.emails).toHaveLength(10);
    expect(level.emails.filter((e) => e.isScam)).toHaveLength(6);
    expect(level.emails.filter((e) => !e.isScam)).toHaveLength(4);
  });

  test("every email has all the required fields and a unique id", () => {
    const ids = new Set();
    for (const email of level.emails) {
      for (const field of FIELDS) expect(email).toHaveProperty(field);
      ids.add(email.id);
    }
    expect(ids.size).toBe(level.emails.length);
  });

  test("every scam has a valid correct reason, a summary and a consequence", () => {
    for (const email of level.emails.filter((e) => e.isScam)) {
      expect(REASONS).toContain(email.correctReason);
      expect(email.summary.length).toBeGreaterThan(0);
      expect(email.consequence.length).toBeGreaterThan(0);
    }
  });

  test("every genuine email has a safe reply and no correct reason", () => {
    for (const email of level.emails.filter((e) => !e.isScam)) {
      expect(email.correctReason).toBe("");
      expect(email.safeReply.length).toBeGreaterThan(0);
    }
  });

  test("every email matches the level's difficulty", () => {
    for (const email of level.emails) {
      expect(email.difficulty).toBe(level.difficulty.toLowerCase());
    }
  });

  test("only fictional .example addresses are used", () => {
    for (const email of level.emails) {
      const sender = email.sender.match(/<(.+)>/)[1];
      expect(sender.endsWith(".example")).toBe(true);
      for (const link of email.links) {
        expect(new URL(link.realUrl).hostname.endsWith(".example")).toBe(true);
      }
    }
  });

  test("the first email is genuine, so the first answer isn't automatically 'report'", () => {
    expect(level.emails[0].isScam).toBe(false);
  });
});