import { getMaxScore, getScoreMessage } from "../logic/scoring";

// Total score across the levels that have been played.
function Summary({ levels, levelScores, onBackToLevels, onStartOver }) {
  const playedLevels = levels.filter((level) => levelScores[level.id] !== undefined);
  const total = playedLevels.reduce((sum, level) => sum + levelScores[level.id], 0);
  const maxTotal = playedLevels.reduce((sum, level) => sum + getMaxScore(level.emails), 0);

  return (
    <main className="screen">
      <h1>Total score</h1>
      <p className="score">
        {total} out of {maxTotal}
      </p>
      <p className="score-message">{getScoreMessage(total, maxTotal)}</p>

      <ul>
        {playedLevels.map((level) => (
          <li key={level.id}>
            {level.title}: {levelScores[level.id]} out of {getMaxScore(level.emails)}
          </li>
        ))}
      </ul>

      <div className="button-row">
        <button type="button" onClick={onBackToLevels}>
          Back to levels
        </button>
        <button type="button" onClick={onStartOver}>
          Start over
        </button>
      </div>
    </main>
  );
}

export default Summary;