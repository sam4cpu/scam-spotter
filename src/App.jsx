import { useEffect, useReducer, useState } from "react";
import { reducer, initialState } from "./logic/reducer";
import { getMaxScore } from "./logic/scoring";
import { LEVELS } from "./data/levels";
import { onlineAvailable } from "./lib/supabase";
import { joinOrganisation, saveResult } from "./lib/api";
import Login from "./components/login";
import Admin from "./components/admin";
import LevelSelect from "./components/levelselect";
import Brief from "./components/brief";
import Level from "./components/level";
import Results from "./components/results";
import Summary from "./components/summary";

// screen is one of: "login", "admin", "select", "brief", "playing", "summary".
// The results screen shows when the level is "playing" and has finished.
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [screen, setScreen] = useState("login");
  const [levelIndex, setLevelIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [levelScores, setLevelScores] = useState({}); // { [levelId]: score }

  // null means a guest. Otherwise { id, name, organisationName }.
  const [player, setPlayer] = useState(null);
  // "idle" | "saved" | "error" (a retry also uses "saving")
  const [saveStatus, setSaveStatus] = useState("idle");

  const level = LEVELS[levelIndex];
  const isLastLevel = levelIndex === LEVELS.length - 1;

  // Save the result as soon as the level ends, for organisation players only.
  // Guests never reach the database.
  useEffect(() => {
    if (!state.finished || !player) return;
    let cancelled = false;
    saveResult(player.id, level.id, state.score, getMaxScore(level.emails))
      .then(() => {
        if (!cancelled) setSaveStatus("saved");
      })
      .catch(() => {
        if (!cancelled) setSaveStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [state.finished, state.score, player, level]);

  const retrySave = () => {
    setSaveStatus("saving");
    saveResult(player.id, level.id, state.score, getMaxScore(level.emails))
      .then(() => setSaveStatus("saved"))
      .catch(() => setSaveStatus("error"));
  };

  const startLevel = (index) => {
    dispatch({ type: "RESET" });
    setSaveStatus("idle");
    setLevelIndex(index);
    setSelectedId(LEVELS[index].emails[0].id);
    setScreen("brief");
  };

  // Keep the score for this level when the player moves on.
  const rememberScore = () =>
    setLevelScores((scores) => ({ ...scores, [level.id]: state.score }));

  const finish = (timedOut) =>
    dispatch({ type: "FINISH_LEVEL", emails: level.emails, timedOut });

  const playAsGuest = () => {
    setPlayer(null);
    setLevelScores({});
    setScreen("select");
  };

  const joinWithCode = async (code, name) => {
    const joined = await joinOrganisation(code, name);
    setPlayer({ id: joined.id, name: name.trim(), organisationName: joined.organisationName });
    setLevelScores({});
    setScreen("select");
  };

  if (screen === "login") {
    return (
      <Login
        onlineAvailable={onlineAvailable}
        onGuest={playAsGuest}
        onOrganisation={joinWithCode}
        onAdmin={() => setScreen("admin")}
      />
    );
  }

  if (screen === "admin") {
    return <Admin onExit={() => setScreen("login")} />;
  }

  if (screen === "select") {
    return (
      <LevelSelect
        levels={LEVELS}
        levelScores={levelScores}
        playerLabel={player ? `${player.name} (${player.organisationName})` : "Guest"}
        onChangePlayer={() => setScreen("login")}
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
    let saveMessage = "Guest mode: this result isn’t saved.";
    if (player) {
      if (saveStatus === "saved") saveMessage = "Your result has been saved for your organisation.";
      else if (saveStatus === "error") saveMessage = "We couldn’t save this result.";
      else saveMessage = "Saving your result…";
    }

    return (
      <Results
        emails={level.emails}
        reports={state.reports}
        score={state.score}
        timedOut={state.timedOut}
        isLastLevel={isLastLevel}
        saveMessage={saveMessage}
        onRetrySave={saveStatus === "error" ? retrySave : undefined}
        onPlayAgain={() => startLevel(levelIndex)}
        onBackToLevels={() => {
          rememberScore();
          setScreen("select");
        }}
        onNext={() => {
          rememberScore();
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