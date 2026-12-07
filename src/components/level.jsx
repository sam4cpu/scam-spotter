import Timer from "./timer";
import InboxList from "./InboxList";
import EmailView from "./EmailView";

// The playing screen: header with the timer and Finish button, then the inbox.
function Level({ level, reports, selectedId, onSelect, onReport, onUnreport, onFinish }) {
  const selectedEmail = level.emails.find((email) => email.id === selectedId);

  return (
    <div className="app">
      <header className="app-header">
        <h1>
          {level.title} ({level.difficulty})
        </h1>
        <Timer duration={level.duration} onTimeUp={() => onFinish(true)} />
        <button type="button" onClick={() => onFinish(false)}>
          Finish level
        </button>
      </header>

      <div className="app-body">
        <InboxList
          emails={level.emails}
          reports={reports}
          selectedId={selectedId}
          onSelect={onSelect}
          onUnreport={onUnreport}
        />
        <EmailView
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