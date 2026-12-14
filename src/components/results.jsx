import { scoreEmail, getMaxScore, getScoreMessage } from "../logic/scoring";
import { getMissedScams, getWronglyReported } from "../logic/review";
import SafetySteps from "./safetysteps";
import { AppHeader, Stepper } from "./chrome";
import { ArrowRightIcon, CheckIcon, ClockIcon, ShieldIcon } from "./icons";

const signed = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : "0");

// Colour of the badge and points for one email's outcome.
function toneFor(points, reportedWithCorrectReason) {
  if (reportedWithCorrectReason) return "good";
  if (points > 0) return "ok";
  if (points < 0) return "bad";
  return "neutral";
}

// Results screen: score, score message, whether the result was saved, an explanation
// for every email, and what to do if you fell for a scam.
function Results({
  emails,
  reports,
  score,
  timedOut,
  isLastLevel,
  saveMessage,
  onRetrySave,
  onPlayAgain,
  onBackToLevels,
  onNext,
}) {
  const maxScore = getMaxScore(emails);
  const missedCount = getMissedScams(emails, reports).length;

  // Counts for the summary boxes. Display only: the score itself comes from the reducer.
  const scams = emails.filter((email) => email.isScam);
  const scamsReported = scams.filter((email) => reports[email.id] !== undefined).length;
  const correctReasons = scams.filter((email) => reports[email.id] === email.correctReason).length;
  const wronglyReported = getWronglyReported(emails, reports);
  const leftAlone = emails.filter((email) => !email.isScam && reports[email.id] === undefined);
  const share = maxScore > 0 ? Math.min(1, Math.max(0, score / maxScore)) : 0;

  return (
    <div className="page">
      <AppHeader />
      <Stepper current={4} />

      <main className="container">
        <section className="results-hero">
          <div>
            <span className="badge">Level complete</span>
            {timedOut && (
              <p className="time-up">
                <ClockIcon /> Time's up. Here's how you did.
              </p>
            )}
            <h1 className="display">{getScoreMessage(score, maxScore)}</h1>
            <p className="lede">
              You reported {scamsReported} of {scams.length} scam emails. Every answer is explained below, so you
              can see what to look for next time.
            </p>
            {saveMessage && (
              <p className="save-message" role="status">
                {saveMessage}{" "}
                {onRetrySave && (
                  <button type="button" className="btn btn-secondary btn-sm" onClick={onRetrySave}>
                    Try saving again
                  </button>
                )}
              </p>
            )}
          </div>

          <div className="card score-card">
            <p className="score-card-label">Your level score</p>
            <p className="score-big">
              <span className="visually-hidden">Score: </span>
              {score}
              <span className="score-of">
                <span aria-hidden="true"> / </span>
                <span className="visually-hidden"> out of </span>
                {maxScore}
              </span>
            </p>
            <div className="meter" aria-hidden="true">
              <span style={{ width: `${share * 100}%` }} />
            </div>
          </div>
        </section>

        <ul className="stat-row">
          <li className="card stat">
            <strong>
              {scamsReported} / {scams.length}
            </strong>
            <span>Scams reported</span>
          </li>
          <li className="card stat">
            <strong>{correctReasons}</strong>
            <span>Correct reason bonuses</span>
          </li>
          <li className="card stat">
            <strong>{wronglyReported.length}</strong>
            <span>Genuine emails reported</span>
          </li>
          <li className="card stat">
            <strong>{leftAlone.length}</strong>
            <span>Genuine emails left alone</span>
          </li>
        </ul>

        <div className="section-head">
          <h2 className="section-title">The clues behind the scams</h2>
          <span className="small">{scams.length} scam emails · answers now revealed</span>
        </div>

        <div className="clue-grid">
          {scams.map((email) => {
            const reason = reports[email.id];
            const { points, outcome } = scoreEmail(email, reason);
            const tone = toneFor(points, reason === email.correctReason);
            return (
              <article key={email.id} className="card clue-card">
                <div className="clue-head">
                  <span className={`badge badge-${tone}`}>{outcome}</span>
                  <span className={`points points-${tone}`}>{signed(points)}</span>
                </div>
                <h3>{email.subject}</h3>
                <p className="clue-reason">Best reason: {email.correctReason}</p>
                {reason && reason !== email.correctReason && (
                  <p className="clue-chose">You chose: {reason}</p>
                )}
                <p>
                  <span className="explain">Why it was a scam:</span> {email.summary}
                </p>
                <p className="clue-consequence">
                  <ShieldIcon />
                  <span>
                    <span className="explain">What could have happened:</span> {email.consequence}
                  </span>
                </p>
              </article>
            );
          })}

          {wronglyReported.map((email) => {
            const { points, outcome } = scoreEmail(email, reports[email.id]);
            return (
              <article key={email.id} className="card clue-card">
                <div className="clue-head">
                  <span className="badge badge-bad">{outcome}</span>
                  <span className="points points-bad">{signed(points)}</span>
                </div>
                <h3>{email.subject}</h3>
                <p>
                  <span className="explain">Why it was genuine:</span> {email.safeReply}
                </p>
              </article>
            );
          })}

          {leftAlone.length > 0 && (
            <article className="card clue-card safe-list">
              <h3>These were safe to leave alone</h3>
              <ul>
                {leftAlone.map((email) => (
                  <li key={email.id}>
                    <CheckIcon />
                    <span>
                      <strong>{email.subject}</strong>
                      <span className="small">Genuine email left alone (0)</span>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          )}
        </div>

        <section className="card safety">
          <ShieldIcon size={20} />
          <div>
            <h2>If you fell for a scam</h2>
            <p>
              {missedCount > 0
                ? `You missed ${missedCount} ${missedCount === 1 ? "scam" : "scams"}. If this had been real, here is what to do. It happens to lots of people, and acting quickly makes a big difference.`
                : "You caught every scam. If one ever does get through, here is what to do."}
            </p>
            <details open={missedCount > 0}>
              <summary>Show the steps</summary>
              <SafetySteps />
            </details>
          </div>
        </section>

        <div className="action-row">
          <button type="button" className="btn btn-secondary" onClick={onPlayAgain}>
            Play this level again
          </button>
          <button type="button" className="btn btn-secondary" onClick={onBackToLevels}>
            Back to levels
          </button>
          <button type="button" className="btn btn-primary" onClick={onNext}>
            {isLastLevel ? "See total score" : "Next level"} <ArrowRightIcon />
          </button>
        </div>
      </main>
    </div>
  );
}

export default Results;
