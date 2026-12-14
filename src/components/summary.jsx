import { getMaxScore, getScoreMessage } from "../logic/scoring";
import { AppHeader, Stepper } from "./chrome";

// Total score across the levels that have been played.
function Summary({ levels, levelScores, onBackToLevels, onStartOver }) {
  const playedLevels = levels.filter((level) => levelScores[level.id] !== undefined);
  const total = playedLevels.reduce((sum, level) => sum + levelScores[level.id], 0);
  const maxTotal = playedLevels.reduce((sum, level) => sum + getMaxScore(level.emails), 0);

  return (
    <div className="page">
      <AppHeader />
      <Stepper current={4} />

      <main className="container">
        <section className="card summary-hero">
          <div>
            <p className="eyebrow">
              {playedLevels.length} of {levels.length} levels complete
            </p>
            <h1 className="display">Your total score</h1>
            <p className="summary-message">{getScoreMessage(total, maxTotal)}</p>
            <p className="lede">
              You don’t need to get every message right to build safer habits. Keep pausing, checking and asking for
              help.
            </p>
            {playedLevels.length < levels.length && (
              <p className="small">Your total only includes the levels you’ve played.</p>
            )}
          </div>
          <div className="summary-total">
            <p className="score-card-label">Total score</p>
            <p className="score-big">
              {total}
              <span className="score-of">
                <span aria-hidden="true"> / </span>
                <span className="visually-hidden"> out of </span>
                {maxTotal}
              </span>
            </p>
          </div>
        </section>

        <ul className="level-grid">
          {playedLevels.map((level) => {
            const score = levelScores[level.id];
            const max = getMaxScore(level.emails);
            const share = max > 0 ? Math.min(1, Math.max(0, score / max)) : 0;
            return (
              <li key={level.id} className="card summary-level">
                <h2>{level.title}</h2>
                <p className="score-mid">
                  {score}
                  <span className="score-of">
                    <span aria-hidden="true"> / </span>
                    <span className="visually-hidden"> out of </span>
                    {max}
                  </span>
                </p>
                <div className="meter" aria-hidden="true">
                  <span style={{ width: `${share * 100}%` }} />
                </div>
              </li>
            );
          })}
        </ul>

        <section className="card closing">
          <div>
            <h2>Scams work by making things feel urgent. You can slow them down.</h2>
            <p className="muted">When in doubt, pause and ask someone you trust. There’s no shame in checking.</p>
          </div>
          <div className="closing-actions">
            <button type="button" className="btn btn-secondary" onClick={onStartOver}>
              Start over
            </button>
            <button type="button" className="btn btn-primary" onClick={onBackToLevels}>
              Back to levels
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Summary;
