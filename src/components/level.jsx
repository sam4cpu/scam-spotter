import Timer from "./timer";
import Inbox from "./inbox";
import Email from "./email";
import { AppHeader } from "./chrome";
import { ArrowRightIcon, FlagIcon, InboxIcon, LockIcon } from "./icons";

// The playing screen: header with the timer and Finish button, then the inbox.
function Level({ level, reports, selectedId, onSelect, onReport, onUnreport, onFinish }) {
  const selectedEmail = level.emails.find((email) => email.id === selectedId);
  const reportedCount = Object.keys(reports).length;

  return (
    <div className="play">
      <AppHeader />

      <header className="play-bar">
        <div>
          <p className="eyebrow">Level {level.id}</p>
          <h1 className="play-title">{level.title}</h1>
        </div>
        <p className="play-hint">
          Read all {level.emails.length} emails · report only what feels suspicious
        </p>
        <div className="play-actions">
          <Timer duration={level.duration} onTimeUp={() => onFinish(true)} />
          <button type="button" className="btn btn-secondary" onClick={() => onFinish(false)}>
            Finish level <ArrowRightIcon />
          </button>
        </div>
      </header>

      <div className="safety-strip">
        <span className="safety-strip-tab">Mail</span>
        <span className="safety-strip-note">
          <LockIcon size={14} /> Practice only: links, attachments and replies are disabled
        </span>
      </div>

      <div className="mail">
        <aside className="folders" aria-label="Folders">
          <p className="folders-title">Your inbox</p>
          <ul className="folder-list">
            <li className="folder is-active">
              <InboxIcon /> Inbox <span className="folder-count">{level.emails.length}</span>
            </li>
            <li className="folder">
              <FlagIcon /> Reported <span className="folder-count">{reportedCount}</span>
            </li>
          </ul>
          <div className="folder-tip">
            <p className="folder-tip-title">Unsure? That’s okay.</p>
            <p>Check the sender, the link and what it asks for. Your answers are reviewed after you finish.</p>
          </div>
        </aside>

        <Inbox
          emails={level.emails}
          reports={reports}
          selectedId={selectedId}
          onSelect={onSelect}
          onUnreport={onUnreport}
        />
        <Email
          email={selectedEmail}
          reportedReason={reports[selectedEmail.id]}
          onReport={onReport}
          onUnreport={onUnreport}
        />
      </div>
    </div>
  );
}

export default Level;
