import { AppHeader } from "./chrome";
import { PrintIcon, RefreshIcon } from "./icons";

// The admin's results screen: every user in the organisation, each level's score and a total.
function AdminDashboard({ organisationName, summaries, levels, onSelect, onRefresh, onSignOut }) {
  // Figures for the summary boxes (display only).
  const finished = summaries.filter((s) => s.playedCount === levels.length).length;
  const started = summaries.filter((s) => s.playedCount > 0);
  const averageShare =
    started.length > 0
      ? started.reduce((sum, s) => sum + (s.maxTotal > 0 ? s.total / s.maxTotal : 0), 0) / started.length
      : null;

  const statusFor = (s) =>
    s.playedCount === levels.length ? "Completed" : s.playedCount > 0 ? "In progress" : "Not started";

  return (
    <div className="page">
      <AppHeader>
        <span className="topbar-note">{organisationName}</span>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onSignOut}>
          Sign out
        </button>
      </AppHeader>

      <main className="container">
        <div className="page-head">
          <div>
            <p className="eyebrow">Admin only</p>
            <h1 className="display">User scores</h1>
            <p className="lede">Results for everyone who has joined with your organisation’s code.</p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={onRefresh}>
            <RefreshIcon /> Refresh
          </button>
        </div>

        <ul className="stat-row stat-row-3">
          <li className="card stat stat-tall">
            <span>Users</span>
            <strong>{summaries.length}</strong>
            <span className="small">Joined with your code</span>
          </li>
          <li className="card stat stat-tall">
            <span>Completed</span>
            <strong>
              {finished} / {summaries.length}
            </strong>
            <span className="small">All {levels.length} levels played</span>
          </li>
          <li className="card stat stat-tall">
            <span>Average score</span>
            <strong>{averageShare === null ? "–" : `${Math.round(averageShare * 100)}%`}</strong>
            <span className="small">Across users who have played</span>
          </li>
        </ul>

        <section className="card table-card">
          {summaries.length === 0 ? (
            <p className="empty">Nobody has played yet. Results appear here once people join with your code.</p>
          ) : (
            <div className="table-wrap">
              <table className="results-table">
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Status</th>
                    {levels.map((level) => (
                      <th scope="col" key={level.id}>
                        {level.title}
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
                      <td>
                        <span className={`status status-${statusFor(s).toLowerCase().replace(" ", "-")}`}>
                          {statusFor(s)}
                        </span>
                      </td>
                      {s.levels.map((l) => (
                        <td key={l.levelId}>{l.played ? `${l.score} / ${l.max}` : "Not played"}</td>
                      ))}
                      <td className="cell-strong">{s.playedCount > 0 ? `${s.total} / ${s.maxTotal}` : "None"}</td>
                      <td className="cell-action">
                        <button type="button" className="btn-text" onClick={() => onSelect(s.id)}>
                          <PrintIcon size={14} /> View and print
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {summaries.length > 0 && (
            <p className="table-foot">
              Showing {summaries.length} {summaries.length === 1 ? "user" : "users"}. Each level shows the most recent
              attempt.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
