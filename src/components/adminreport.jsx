// The print view for one user. The buttons have the "no-print" class, so when the
// admin prints, only the results are printed.
function AdminReport({ organisationName, summary, onBack }) {
  const printed = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="screen">
      <div className="button-row no-print">
        <button type="button" onClick={onBack}>
          Back to the list
        </button>
        <button type="button" onClick={() => window.print()}>
          Print
        </button>
      </div>

      <section className="print-area">
        <h1>Scam Spotter results</h1>
        <p>
          <strong>Organisation:</strong> {organisationName}
          <br />
          <strong>Name:</strong> {summary.name}
          <br />
          <strong>Printed:</strong> {printed}
        </p>

        <table className="results-table">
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
                <th scope="row">
                  {l.title} ({l.difficulty})
                </th>
                <td>{l.played ? `${l.score} out of ${l.max}` : "Not played"}</td>
                <td>{l.played ? new Date(l.date).toLocaleDateString("en-GB") : "-"}</td>
                <td>{l.played ? l.attempts : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="score">
          Total: {summary.playedCount > 0 ? `${summary.total} out of ${summary.maxTotal}` : "No levels played"}
        </p>
        <p>
          <strong>Feedback:</strong> {summary.message}
        </p>
        <p className="small">Each level shows the player’s most recent attempt.</p>
      </section>
    </main>
  );
}

export default AdminReport;