import { useReducer, useState } from "react";
import { reducer, initialState } from "./logic/reducer";
import { LEVELS } from "./data/levels";
import LevelSelect from "./components/levelselect";
import Brief from "./components/brief";
import Level from "./components/level";
import Results from "./components/results";
import Summary from "./components/summary";

// screen is one of: "select", "brief", "playing", "summary".
// The results screen shows when the level is "playing" and has finished.
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [screen, setScreen] = useState("select");
  const [levelIndex, setLevelIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [levelScores, setLevelScores] = useState({}); // { [levelId]: score }

  const level = LEVELS[levelIndex];
  const isLastLevel = levelIndex === LEVELS.length - 1;

  const startLevel = (index) => {
    dispatch({ type: "RESET" });
    setLevelIndex(index);
    setSelectedId(LEVELS[index].emails[0].id);
    setScreen("brief");
  };

  // Keep the score for this level when the player moves on.
  // "Play this level again" doesn't call this, so a replay overwrites nothing
  // until the player finishes and moves on again.
  const saveScore = () =>
    setLevelScores((scores) => ({ ...scores, [level.id]: state.score }));

  const finish = (timedOut) =>
    dispatch({ type: "FINISH_LEVEL", emails: level.emails, timedOut });

  if (screen === "select") {
    return (
      <LevelSelect
        levels={LEVELS}
        levelScores={levelScores}
        onStart={startLevel}
        onSummary={() => setScreen("summary")}
      />
    );
  }

  if (screen === "summary") {
    return (
      <Summary
        levels={LEVELS}
        levelScores={levelScores}
        onBackToLevels={() => setScreen("select")}
        onStartOver={() => {
          setLevelScores({});
          setScreen("select");
        }}
      />
    );
  }

  if (screen === "brief") {
    return (
      <Brief
        level={level}
        onBegin={() => setScreen("playing")}
        onBack={() => setScreen("select")}
      />
    );
  }

  // screen === "playing"
  if (state.finished) {
    return (
      <Results
        emails={level.emails}
        reports={state.reports}
        score={state.score}
        timedOut={state.timedOut}
        isLastLevel={isLastLevel}
        onPlayAgain={() => startLevel(levelIndex)}
        onBackToLevels={() => {
          saveScore();
          setScreen("select");
        }}
        onNext={() => {
          saveScore();
          if (isLastLevel) setScreen("summary");
          else startLevel(levelIndex + 1);
        }}
      />
    );
  }

  return (
    <Level
      level={level}
      reports={state.reports}
      selectedId={selectedId}
      onSelect={setSelectedId}
      onReport={(id, reason) => dispatch({ type: "REPORT_EMAIL", id, reason })}
      onUnreport={(id) => dispatch({ type: "UNREPORT_EMAIL", id })}
      onFinish={finish}
    />
  );
}