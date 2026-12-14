import { useState } from "react";
import { AppHeader } from "./chrome";

function AdminLogin({ onSignIn, onBack, initialError }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(initialError || "");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await onSignIn(email, password);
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
          <p className="lede">Sign in to see your organisation’s scores.</p>
        </div>

        <section className="card auth-card" aria-labelledby="admin-login-title">
          <div className="role-tabs" role="group" aria-label="Sign in as">
            <button type="button" className="role-tab" aria-pressed="false" onClick={onBack}>
              User
            </button>
            <button type="button" className="role-tab is-active" aria-pressed="true">
              Admin
              <small>Admin access only</small>
            </button>
          </div>

          <h2 id="admin-login-title" className="auth-title">
            Admin login
          </h2>
          <p className="muted">Sign in to continue.</p>

          <form onSubmit={submit} className="form">
            <label className="field">
              <span className="field-label">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                placeholder="name@example.com"
                required
              />
            </label>
            <div className="field">
              <label className="field-label" htmlFor="admin-password">
                Password
              </label>
              <div className="input-with-action">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="input-action"
                  onClick={() => setShowPassword((shown) => !shown)}
                  aria-pressed={showPassword}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
              {busy ? "Signing in…" : "Sign in"}
            </button>
            <p className="small">Go straight to user scores. No quiz required.</p>
          </form>
        </section>
      </main>
    </div>
  );
}

export default AdminLogin;
