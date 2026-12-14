import { getMaxScore, POINTS } from "../logic/scoring";
import { AppHeader, Stepper, Avatar } from "./chrome";
import { ArrowRightIcon } from "./icons";

// Short descriptions for each level card. Purely wording; edit freely.
const LEVEL_COPY = {
  Easy: {
    tagline: "Spot the obvious signs.",
    blurb: "Everyday messages with clear warning signs, like prize wins, parcel fees and password alerts.",
  },
  Medium: {
    tagline: "Look closer.",
    blurb: "Banks, subscriptions, deliveries and refunds that look a lot more convincing.",
  },
  Hard: {
    tagline: "Small clues. Big risk.",
    blurb: "Workplace requests, invoices and job checks with very few obvious warning signs.",
  },
};

const signed = (n) => (n > 0 ? `+${n}` : `−${Math.abs(n)}`);

// Level selection screen. Shows who is playing, and the saved score next to levels already played.
function LevelSelect({ levels, levelScores, playerLabel, onChangePlayer, onStart, onSummary }) {
  const played = Object.keys(levelScores).length;
  // The first level not played yet gets the main (dark) button.
  const nextIndex = levels.findIndex((level) => levelScores[level.id] === undefined);
  const emailCount = levels[0]?.emails.length ?? 0;

  return (
    <div className="page">
      <AppHeader>
        <button type="button" className="btn-text" onClick={onChangePlayer}>
          Change player
        </button>
        <Avatar name={playerLabel} />
      </AppHeader>
      <Stepper current={1} playerLabel={`Playing as: ${playerLabel}`} />

      <main className="container">
        <div className="page-head">
          <div>
            <p className="eyebrow">Your inbox. Your instincts.</p>
            <h1 className="display">Learn to spot a scam.</h1>
            <p className="lede">
              Practise with the kinds of emails you might get in everyday life. Start with Easy, or choose your
              level.
            </p>
          </div>
          <aside className="card aside-note">
            <h2>A safe place to make mistakes</h2>
            <p>Nothing is sent. No links are live. This is practice.</p>
          </aside>
        </div>

        <ul className="level-grid">
          {levels.map((level, index) => {
            const score = levelScores[level.id];
            const isPlayed = score !== undefined;
            const copy = LEVEL_COPY[level.difficulty];
            const preview = level.emails[0];
            return (
              <li key={level.id} className="card level-card">
                <div className="level-preview" aria-hidden="true">
                  <div className="mini-email">
                    <p className="mini-sender">{preview.sender.split("<")[0].trim()}</p>
                    <p className="mini-subject">{preview.subject}</p>
                    <span className="mini-line" />
                    <span className="mini-line short" />
                  </div>
                </div>
                <div className="level-body">
                  <p className="level-number">Level {index + 1}</p>
                  <h2 className="level-title">{level.title}</h2>
                  {copy && (
                    <>
                      <p className="level-tagline">{copy.tagline}</p>
                      <p className="level-blurb">{copy.blurb}</p>
                    </>
                  )}
                  <p className="level-meta">
                    {level.emails.length} emails · {Math.floor(level.duration / 60)} min
                  </p>
                  <p className={`level-status${isPlayed ? " is-played" : ""}`}>
                    {isPlayed
                      ? `Last score: ${score} out of ${getMaxScore(level.emails)}`
                      : "Not played yet"}
                  </p>
                  <button
                    type="button"
                    className={`btn btn-block ${index === nextIndex ? "btn-primary" : "btn-secondary"}`}
                    onClick={() => onStart(index)}
                  >
                    {isPlayed ? `Play ${level.title} again` : `Start ${level.title}`}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        {played > 0 && (
          <div className="card total-strip">
            <p>
              You’ve played {played} of {levels.length} levels.
            </p>
            <button type="button" className="btn btn-primary" onClick={onSummary}>
              See total score <ArrowRightIcon />
            </button>
          </div>
        )}

        <section className="card how-it-works" aria-labelledby="how-title">
          <div>
            <h2 id="how-title">Read. Decide. Report.</h2>
            <p>
              Review all {emailCount} emails. Use Report on the right to flag a message and choose a reason. Leave
              genuine emails alone. You can unreport before finishing.
            </p>
          </div>
          <div>
            <h3>Every careful decision counts</h3>
            <dl className="points-grid">
              <div>
                <dt>Report a scam</dt>
                <dd>{signed(POINTS.correctReport)}</dd>
              </div>
              <div>
                <dt>Choose the correct reason</dt>
                <dd>{signed(POINTS.correctReason)}</dd>
              </div>
              <div className="is-negative">
                <dt>Report a genuine email</dt>
                <dd>{signed(POINTS.wrongReport)}</dd>
              </div>
              <div className="is-negative">
                <dt>Miss a scam</dt>
                <dd>{signed(POINTS.missedScam)}</dd>
              </div>
            </dl>
            <p className="small">No points for leaving genuine emails alone. No speed bonus. Explanations unlock after each level.</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default LevelSelect;
