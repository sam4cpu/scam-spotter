import { calculateScore } from "./scoring";

export const initialState = {
  reports: {}, // { [emailId]: reason }
  finished: false,
  timedOut: false, // true if the level ended because the timer ran out
  score: 0,
};

export function reducer(state, action) {
  switch (action.type) {
    case "REPORT_EMAIL":
      if (state.finished) return state;
      return {
        ...state,
        reports: { ...state.reports, [action.id]: action.reason },
      };

    case "UNREPORT_EMAIL": {
      if (state.finished) return state;
      const rest = { ...state.reports };
      delete rest[action.id];
      return { ...state, reports: rest };
    }

    case "FINISH_LEVEL":
      if (state.finished) return state; // ignore a second finish
      return {
        ...state,
        finished: true,
        timedOut: action.timedOut === true,
        score: calculateScore(state.reports, action.emails),
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}