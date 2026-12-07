import { describe, test, expect } from "vitest";
import {
  calculateScore,
  getMaxScore,
  getScoreMessage,
  scoreEmail,
  POINTS,
  SCORE_BANDS,
} from "./scoring";

const scam = { id: 1, isScam: true, correctReason: "The link looks suspicious" };
const safe = { id: 2, isScam: false, correctReason: "" };

describe("calculateScore", () => {
  test("scam reported with the correct reason gets points and the bonus", () => {
    const score = calculateScore({ 1: "The link looks suspicious" }, [scam]);
    expect(score).toBe(POINTS.correctReport + POINTS.correctReason);
  });

  test("scam reported with the wrong reason gets points but no bonus", () => {
    expect(calculateScore({ 1: "Other" }, [scam])).toBe(POINTS.correctReport);
  });

  test("genuine email reported loses points", () => {
    expect(calculateScore({ 2: "Other" }, [safe])).toBe(POINTS.wrongReport);
  });

  test("scam left unreported loses points", () => {
    expect(calculateScore({}, [scam])).toBe(POINTS.missedScam);
  });

  test("no reports gives a valid score", () => {
    expect(calculateScore({}, [scam, safe])).toBe(POINTS.missedScam);
  });

  test("reporting everything scores worse than careful play", () => {
    const careful = calculateScore({ 1: "The link looks suspicious" }, [scam, safe]);
    const everything = calculateScore({ 1: "The link looks suspicious", 2: "Other" }, [scam, safe]);
    expect(everything).toBeLessThan(careful);
  });
});

describe("scoreEmail", () => {
  test("describes each outcome", () => {
    expect(scoreEmail(scam, "The link looks suspicious").outcome).toMatch(/correct reason/);
    expect(scoreEmail(scam, "Other").outcome).toMatch(/different reason/);
    expect(scoreEmail(scam, undefined).outcome).toBe("Scam missed");
    expect(scoreEmail(safe, "Other").outcome).toMatch(/by mistake/);
    expect(scoreEmail(safe, undefined).points).toBe(0);
  });
});

describe("getMaxScore", () => {
  test("counts only the scams, each at full marks", () => {
    expect(getMaxScore([scam, safe, { ...scam, id: 3 }])).toBe(
      2 * (POINTS.correctReport + POINTS.correctReason)
    );
  });

  test("is 0 when there are no scams", () => {
    expect(getMaxScore([safe])).toBe(0);
  });
});

describe("getScoreMessage", () => {
  const max = 200;

  test("top band at and above 80%", () => {
    expect(getScoreMessage(160, max)).toBe(SCORE_BANDS[0].message);
    expect(getScoreMessage(200, max)).toBe(SCORE_BANDS[0].message);
    expect(getScoreMessage(159, max)).toBe(SCORE_BANDS[1].message);
  });

  test("middle band from 40% up to 80%", () => {
    expect(getScoreMessage(80, max)).toBe(SCORE_BANDS[1].message);
    expect(getScoreMessage(79, max)).toBe(SCORE_BANDS[2].message);
  });

  test("lowest band covers low and negative scores", () => {
    expect(getScoreMessage(0, max)).toBe(SCORE_BANDS[2].message);
    expect(getScoreMessage(-100, max)).toBe(SCORE_BANDS[2].message);
  });

  test("does not crash when the maximum is 0", () => {
    expect(getScoreMessage(0, 0)).toBe(SCORE_BANDS[2].message);
  });
});