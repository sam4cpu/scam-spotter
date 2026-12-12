import { test, expect } from "vitest";
import { formatTime } from "./formatTime";

test("formats whole minutes and seconds", () => {
  expect(formatTime(240)).toBe("4:00");
  expect(formatTime(120)).toBe("2:00");
  expect(formatTime(60)).toBe("1:00");
  expect(formatTime(9)).toBe("0:09");
});

test("never shows a negative time", () => {
  expect(formatTime(0)).toBe("0:00");
  expect(formatTime(-3)).toBe("0:00");
});