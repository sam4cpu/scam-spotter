import { useState } from "react";
import { AppHeader } from "./chrome";

// First screen: play as a guest, or join with an organisation code.
function Login({ onlineAvailable, onGuest, onOrganisation, onAdmin }) {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await onOrganisation(code, name);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="page">
      <AppHeader>
        <span className="topbar-note">Scam awareness</span>
      </AppHeader>

      <main className="auth">
        <div className="auth-intro">
          <p className="eyebrow">Your inbox. Your instincts.</p>
          <h1 className="display">Learn to spot a scam.</h1>
          <p className="lede">Practise with everyday emails in a safe, pretend inbox.</p>
        </div>

        <section className="card auth-card" aria-labelledby="login-title">
          <div className="role-tabs" role="group" aria-label="Sign in as">
            <button type="button" className="role-tab is-active" aria-pressed="true">
              User
            </button>
            <button
              type="button"
              className="role-tab"
              aria-pressed="false"
              onClick={onAdmin}
              disabled={!onlineAvailable}
            >
              Admin
              <small>{onlineAvailable ? "Admin access only" : "Not available on this version"}</small>
            </button>
          </div>

          <h2 id="login-title" className="auth-title">
            User login
          </h2>
          <p className="muted">Join with the code from your organisation, or practise as a guest.</p>

          {onlineAvailable ? (
            <form onSubmit={submit} className="form">
              <label className="field">
                <span className="field-label">Organisation code</span>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  autoComplete="off"
                  required
                />
              </label>
              <label className="field">
                <span className="field-label">Your name or ID</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="off"
                  maxLength={60}
                  required
                />
              </label>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
                {busy ? "Checking…" : "Join"}
              </button>
              <p className="small">Your results will be saved and your organisation’s admin can see them.</p>
            </form>
          ) : (
            <p className="notice">Organisation login isn’t available on this version.</p>
          )}

          <div className="divider">
            <span>or</span>
          </div>

          <button
            type="button"
            className={`btn btn-block ${onlineAvailable ? "btn-secondary" : "btn-primary"}`}
            onClick={onGuest}
          >
            Continue as guest
          </button>
          <p className="small">Play every level without entering any details. Your results aren’t saved.</p>
        </section>
      </main>
    </div>
  );
}

export default Login;
