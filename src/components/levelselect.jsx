import { getMaxScore } from "../logic/scoring";

// Level selection screen. Shows who is playing, and the saved score next to levels already played.
function LevelSelect({ levels, levelScores, playerLabel, onChangePlayer, onStart, onSummary }) {
  const played = Object.keys(levelScores).length;

  return (
    <main className="screen">
      <h1>Scam Spotter</h1>
      <p>
        Playing as: <strong>{playerLabel}</strong>{" "}
        <button type="button" className="link-button" onClick={onChangePlayer}>
          Change player
        </button>
      </p>
      <p>Choose a level.</p>

      <ul className="level-list">
        {levels.map((level, index) => {
          const score = levelScores[level.id];
          return (
            <li key={level.id} className="level-item">
              <div>
                <strong>{level.title}</strong> ({level.difficulty})
                <br />
                {score !== undefined
                  ? `Last score: ${score} out of ${getMaxScore(level.emails)}`
                  : "Not played yet"}
              </div>
              <button type="button" onClick={() => onStart(index)}>
                {score !== undefined ? "Play again" : "Start"}
              </button>
            </li>
          );
        })}
      </ul>

      {played > 0 && (
        <button type="button" onClick={onSummary}>
          See total score
        </button>
      )}
    </main>
  );
}

export default LevelSelect;