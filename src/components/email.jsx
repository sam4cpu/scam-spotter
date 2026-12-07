import { REASONS } from "../data/reasons";

// Right pane: the open email, with the Report control on the right.
// Links show their real address on hover but cannot be opened.
function Email({ email, reportedReason, onReport, onUnreport }) {
  return (
    <section className="email-view" aria-label="Open email">
      <div className="email-header">
        <div>
          <h2>{email.subject}</h2>
          <p className="email-from">From: {email.sender}</p>
        </div>

        <div className="report-area">
          {reportedReason ? (
            <>
              <p className="report-status">Reported: {reportedReason}</p>
              <button type="button" onClick={() => onUnreport(email.id)}>
                Remove report
              </button>
            </>
          ) : (
            <select
              key={email.id}
              defaultValue=""
              aria-label="Report this email and choose a reason"
              onChange={(e) => onReport(email.id, e.target.value)}
            >
              <option value="" disabled>
                Report…
              </option>
              {REASONS.map((reason) => (
                <option key={reason} value={reason}>
                  {reason}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      <p className="email-body">{email.body}</p>

      {email.links.length > 0 && (
        <p className="email-links">
          {email.links.map((link) => (
            <span
              key={link.text}
              className="fake-link"
              title={link.realUrl}
              tabIndex={0}
            >
              {link.text}
            </span>
          ))}
        </p>
      )}
    </section>
  );
}

export default Email;