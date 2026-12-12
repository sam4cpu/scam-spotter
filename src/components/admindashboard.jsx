// The admin's results screen: every user in the organisation, each level's score and a total.
function AdminDashboard({ organisationName, summaries, levels, onSelect, onRefresh, onSignOut }) {
  return (
    <main className="screen wide">
      <h1>{organisationName}</h1>
      <p>Results for everyone who has joined with your organisation’s code.</p>

      <div className="button-row">
        <button type="button" onClick={onRefresh}>
          Refresh
        </button>
        <button type="button" onClick={onSignOut}>
          Sign out
        </button>
      </div>

      {summaries.length === 0 ? (
        <p>Nobody has played yet.</p>
      ) : (
        <div className="table-wrap">
          <table className="results-table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                {levels.map((level) => (
                  <th scope="col" key={level.id}>
                    {level.title} ({level.difficulty})
                  </th>
                ))}
                <th scope="col">Total</th>
                <th scope="col">
                  <span className="visually-hidden">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {summaries.map((s) => (
                <tr key={s.id}>
                  <th scope="row">{s.name}</th>
                  {s.levels.map((l) => (
                    <td key={l.levelId}>{l.played ? `${l.score} out of ${l.max}` : "Not played"}</td>
                  ))}
                  <td>{s.playedCount > 0 ? `${s.total} out of ${s.maxTotal}` : "None"}</td>
                  <td>
                    <button type="button" onClick={() => onSelect(s.id)}>
                      View and print
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default AdminDashboard;