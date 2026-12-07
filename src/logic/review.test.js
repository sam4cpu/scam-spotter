import { describe, test, expect } from "vitest";
import { getMissedScams, getWronglyReported } from "./review";

const emails = [
  { id: 1, isScam: true },
  { id: 2, isScam: true },
  { id: 3, isScam: false },
  { id: 4, isScam: false },
];

describe("getMissedScams", () => {
  test("lists scams that were not reported", () => {
    const missed = getMissedScams(emails, { 1: "Other" });
    expect(missed.map((e) => e.id)).toEqual([2]);
  });

  test("is empty when every scam was reported", () => {
    expect(getMissedScams(emails, { 1: "Other", 2: "Other" })).toEqual([]);
  });

  test("counts every scam when nothing was reported", () => {
    expect(getMissedScams(emails, {})).toHaveLength(2);
  });

  test("ignores genuine emails", () => {
    expect(getMissedScams([emails[2]], {})).toEqual([]);
  });
});

describe("getWronglyReported", () => {
  test("lists genuine emails that were reported", () => {
    const wrong = getWronglyReported(emails, { 3: "Other", 1: "Other" });
    expect(wrong.map((e) => e.id)).toEqual([3]);
  });

  test("is empty when only scams were reported", () => {
    expect(getWronglyReported(emails, { 1: "Other" })).toEqual([]);
  });
});