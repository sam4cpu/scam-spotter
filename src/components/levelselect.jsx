import { getMaxScore } from "../logic/scoring";

// Level selection screen. Shows the saved score next to levels already played.
function LevelSelect({ levels, levelScores, onStart, onSummary }) {
  const played = Object.keys(levelScores).length;

  return (
    <main className="screen">
      <h1>Scam Spotter</h1>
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