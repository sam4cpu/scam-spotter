import { scoreEmail, getMaxScore, getScoreMessage } from "../logic/scoring";
import { getMissedScams } from "../logic/review";
import SafetySteps from "./safetysteps";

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

  return (
    <main className="results">
      <h1>Level complete</h1>
      {timedOut && <p className="time-up">Time's up. Here's how you did.</p>}
      <p className="score">
        Score: {score} out of {maxScore}
      </p>
      <p className="score-message">{getScoreMessage(score, maxScore)}</p>

      {saveMessage && (
        <p className="save-message" role="status">
          {saveMessage}{" "}
          {onRetrySave && (
            <button type="button" onClick={onRetrySave}>
              Try saving again
            </button>
          )}
        </p>
      )}

      <h2>Your emails</h2>
      <ul className="results-list">
        {emails.map((email) => {
          const reported = reports[email.id] !== undefined;
          const { points, outcome } = scoreEmail(email, reports[email.id]);
          const sign = points > 0 ? "+" : "";

          return (
            <li key={email.id}>
              <strong>{email.subject}</strong>
              <br />
              {outcome} ({sign}
              {points})

              {email.isScam && (
                <>
                  <br />
                  <span className="explain">Why it was a scam:</span> {email.summary}
                  <br />
                  <span className="explain">What could have happened:</span> {email.consequence}
                </>
              )}

              {!email.isScam && reported && (
                <>
                  <br />
                  <span className="explain">Why it was genuine:</span> {email.safeReply}
                </>
              )}
            </li>
          );
        })}
      </ul>

      <section className="safety">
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
      </section>

      <div className="button-row">
        <button type="button" onClick={onPlayAgain}>
          Play this level again
        </button>
        <button type="button" onClick={onBackToLevels}>
          Back to levels
        </button>
        <button type="button" onClick={onNext}>
          {isLastLevel ? "See total score" : "Next level"}
        </button>
      </div>
    </main>
  );
}

export default Results;