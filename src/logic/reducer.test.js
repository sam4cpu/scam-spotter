import { describe, test, expect } from "vitest";
import { reducer, initialState } from "./reducer";

const emails = [
  { id: 1, isScam: true, correctReason: "Other" },
  { id: 2, isScam: false, correctReason: "" },
];

describe("reducer", () => {
  test("reporting stores the reason", () => {
    const state = reducer(initialState, { type: "REPORT_EMAIL", id: 1, reason: "Other" });
    expect(state.reports[1]).toBe("Other");
  });

  test("unreporting removes the report", () => {
    const reported = reducer(initialState, { type: "REPORT_EMAIL", id: 1, reason: "Other" });
    const state = reducer(reported, { type: "UNREPORT_EMAIL", id: 1 });
    expect(state.reports[1]).toBeUndefined();
  });

  test("reporting again replaces the reason", () => {
    let state = reducer(initialState, { type: "REPORT_EMAIL", id: 1, reason: "Other" });
    state = reducer(state, { type: "REPORT_EMAIL", id: 1, reason: "The link looks suspicious" });
    expect(state.reports[1]).toBe("The link looks suspicious");
    expect(Object.keys(state.reports)).toHaveLength(1);
  });

  test("unreporting an email that was never reported changes nothing", () => {
    const state = reducer(initialState, { type: "UNREPORT_EMAIL", id: 9 });
    expect(state.reports).toEqual({});
  });

  test("finishing twice does not change the score", () => {
    let state = reducer(initialState, { type: "REPORT_EMAIL", id: 1, reason: "Other" });
    state = reducer(state, { type: "FINISH_LEVEL", emails });
    const firstScore = state.score;
    state = reducer(state, { type: "FINISH_LEVEL", emails });
    expect(state.score).toBe(firstScore);
  });

  test("reports are ignored after the level has finished", () => {
    let state = reducer(initialState, { type: "FINISH_LEVEL", emails });
    state = reducer(state, { type: "REPORT_EMAIL", id: 1, reason: "Other" });
    expect(state.reports).toEqual({});
  });

  test("records whether the level ended because time ran out", () => {
    const byTimer = reducer(initialState, { type: "FINISH_LEVEL", emails, timedOut: true });
    const byButton = reducer(initialState, { type: "FINISH_LEVEL", emails, timedOut: false });
    expect(byTimer.timedOut).toBe(true);
    expect(byButton.timedOut).toBe(false);
  });

  test("a second finish from the timer does not overwrite a button finish", () => {
    let state = reducer(initialState, { type: "FINISH_LEVEL", emails, timedOut: false });
    state = reducer(state, { type: "FINISH_LEVEL", emails, timedOut: true });
    expect(state.timedOut).toBe(false);
  });

  test("reset returns to the starting state", () => {
    let state = reducer(initialState, { type: "REPORT_EMAIL", id: 1, reason: "Other" });
    state = reducer(state, { type: "FINISH_LEVEL", emails });
    expect(reducer(state, { type: "RESET" })).toEqual(initialState);
  });
});