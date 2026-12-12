import { describe, test, expect } from "vitest";
import { summarisePlayer } from "./adminResults";

const levels = [
  { id: 1, title: "Level 1", difficulty: "Easy" },
  { id: 2, title: "Level 2", difficulty: "Medium" },
  { id: 3, title: "Level 3", difficulty: "Hard" },
];

const result = (level_id, score, max_score, created_at) => ({ level_id, score, max_score, created_at });

describe("summarisePlayer", () => {
  test("shows each level's score and a total", () => {
    const player = {
      id: "p1",
      name: "Sam",
      results: [result(1, 200, 300, "2026-12-01T10:00:00Z"), result(2, 100, 300, "2026-12-01T11:00:00Z")],
    };
    const s = summarisePlayer(player, levels);
    expect(s.levels[0]).toMatchObject({ played: true, score: 200, max: 300 });
    expect(s.levels[1]).toMatchObject({ played: true, score: 100, max: 300 });
    expect(s.total).toBe(300);
    expect(s.maxTotal).toBe(600);
    expect(s.playedCount).toBe(2);
  });

  test("marks levels that haven't been played", () => {
    const s = summarisePlayer({ id: "p1", name: "Sam", results: [result(1, 50, 300, "2026-12-01T10:00:00Z")] }, levels);
    expect(s.levels[1].played).toBe(false);
    expect(s.levels[2].played).toBe(false);
  });

  test("uses the latest attempt when a level was played more than once", () => {
    const player = {
      id: "p1",
      name: "Sam",
      results: [
        result(1, 300, 300, "2026-12-01T10:00:00Z"),
        result(1, 100, 300, "2026-12-02T10:00:00Z"),
        result(1, 200, 300, "2026-12-01T12:00:00Z"),
      ],
    };
    const s = summarisePlayer(player, levels);
    expect(s.levels[0].score).toBe(100);
    expect(s.levels[0].attempts).toBe(3);
    expect(s.total).toBe(100);
  });

  test("handles a player with no results", () => {
    const s = summarisePlayer({ id: "p1", name: "Sam", results: [] }, levels);
    expect(s.playedCount).toBe(0);
    expect(s.total).toBe(0);
    expect(s.message).toBe("No levels played yet.");
  });

  test("handles a missing results field", () => {
    const s = summarisePlayer({ id: "p1", name: "Sam" }, levels);
    expect(s.playedCount).toBe(0);
  });

  test("gives a score message based on the total", () => {
    const player = { id: "p1", name: "Sam", results: [result(1, 290, 300, "2026-12-01T10:00:00Z")] };
    expect(summarisePlayer(player, levels).message).toMatch(/Excellent/);
  });

  test("keeps negative scores", () => {
    const s = summarisePlayer({ id: "p1", name: "Sam", results: [result(1, -100, 300, "2026-12-01T10:00:00Z")] }, levels);
    expect(s.total).toBe(-100);
  });
});