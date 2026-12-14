import { ArrowLeftIcon, PrintIcon } from "./icons";

// The print view for one user. The buttons have the "no-print" class, so when the
// admin prints, only the results are printed.
function AdminReport({ organisationName, summary, onBack }) {
  const printed = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="report-page">
      <div className="report-toolbar no-print">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          <ArrowLeftIcon /> Back to the list
        </button>
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>
          <PrintIcon /> Print
        </button>
      </div>

      <section className="print-area report-sheet">
        <p className="report-brand">
          <span className="brand-mark">SS</span> Scam Spotter
        </p>
        <h1>Score report</h1>
        <p className="report-sub">Phishing practice · Printed {printed}</p>

        <div className="report-summary">
          <div>
            <h2>{summary.name}</h2>
            <p className="muted">{organisationName}</p>
            <p>
              <strong>Feedback:</strong> {summary.message}
            </p>
          </div>
          <div className="report-total">
            <p className="score-card-label">Total</p>
            <p className="score-big">
              {summary.playedCount > 0 ? (
                <>
                  {summary.total}
                  <span className="score-of">
                    <span aria-hidden="true"> / </span>
                    <span className="visually-hidden"> out of </span>
                    {summary.maxTotal}
                  </span>
                </>
              ) : (
                <span className="score-none">No levels played</span>
              )}
            </p>
          </div>
        </div>

        <h2 className="report-heading">Score breakdown</h2>
        <table className="report-table">
          <thead>
            <tr>
              <th scope="col">Level</th>
              <th scope="col">Score</th>
              <th scope="col">Date played</th>
              <th scope="col">Attempts</th>
            </tr>
          </thead>
          <tbody>
            {summary.levels.map((l) => (
              <tr key={l.levelId}>
                <th scope="row">{l.title}</th>
                <td className="cell-strong">{l.played ? `${l.score} / ${l.max}` : "Not played"}</td>
                <td>{l.played ? new Date(l.date).toLocaleDateString("en-GB") : "-"}</td>
                <td>{l.played ? l.attempts : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="report-foot">
          Each level shows the player’s most recent attempt. Training use only: share this report only with
          authorised people.
        </p>
      </section>
    </div>
  );
}

export default AdminReport;
