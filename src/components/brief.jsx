import { AppHeader, Stepper } from "./chrome";
import { ArrowLeftIcon, ArrowRightIcon, ClockIcon, FlagIcon } from "./icons";

// Tips shown before each level starts.
function Brief({ level, onBegin, onBack }) {
  const minutes = Math.floor(level.duration / 60);

  return (
    <div className="page">
      <AppHeader />
      <Stepper current={2} />

      <main className="container">
        <div className="page-head">
          <div>
            <span className="badge">
              Level {level.id} · {level.difficulty}
            </span>
            <h1 className="display">Everyday messages can hide scams.</h1>
            <p className="lede">
              Before you open the {level.title} inbox, build a habit: pause, check, then decide. Here are a few
              clues to keep in mind.
            </p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            <ArrowLeftIcon /> Back to levels
          </button>
        </div>

        <div className="brief-grid">
          <section aria-labelledby="tips-title">
            <h2 id="tips-title" className="section-title">
              Tips for this level
            </h2>
            <ul className="tip-grid">
              {level.tips.map((tip) => (
                <li key={tip} className="card tip-card">
                  {tip}
                </li>
              ))}
            </ul>

            <p className="callout">
              <FlagIcon />
              <span>
                Report any email you think is a scam, and choose why. Use Report on the right of an email. A
                reported email can be unreported before you finish. Genuine emails don’t need a report.
              </span>
            </p>
          </section>

          <aside className="card start-card">
            <h2>Your {level.title} inbox</h2>
            <p>
              {level.emails.length} realistic emails. A mix of everyday messages and things worth questioning. The
              answers stay hidden until you finish.
            </p>
            <p className="timer-note">
              <ClockIcon />
              You have {minutes} minutes to check the inbox.
            </p>
            <button type="button" className="btn btn-primary btn-block" onClick={onBegin}>
              Open {level.title} inbox <ArrowRightIcon />
            </button>
            <p className="small">Nothing you do here affects real email.</p>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default Brief;
