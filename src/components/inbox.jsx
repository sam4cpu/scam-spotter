// Left pane: the list of emails. A reported email shows a flag button
// that removes the report (the "unreport" action).
function Inbox({ emails, reports, selectedId, onSelect, onUnreport }) {
  return (
    <ul className="inbox-list" aria-label="Inbox">
      {emails.map((email) => {
        const reported = reports[email.id] !== undefined;
        const isSelected = email.id === selectedId;
        return (
          <li
            key={email.id}
            className={
              "inbox-row" +
              (isSelected ? " selected" : "") +
              (reported ? " reported" : "")
            }
          >
            <button
              type="button"
              className="inbox-row-main"
              onClick={() => onSelect(email.id)}
              aria-current={isSelected ? "true" : undefined}
            >
              <span className="inbox-sender">{email.sender.split("<")[0].trim()}</span>
              <span className="inbox-subject">{email.subject}</span>
            </button>

            {reported && (
              <button
                type="button"
                className="flag-button"
                onClick={() => onUnreport(email.id)}
                aria-label={`Remove report from "${email.subject}"`}
                title="Remove report"
              >
                Flagged
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default Inbox;