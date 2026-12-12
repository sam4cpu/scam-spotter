import { useState } from "react";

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
    <main className="screen">
      <h1>Scam Spotter</h1>
      <p>Practise spotting scam emails. Choose how you want to play.</p>

      <section className="panel">
        <h2>Play as a guest</h2>
        <p>Play every level without entering any details. Your results aren’t saved.</p>
        <button type="button" onClick={onGuest}>
          Continue as guest
        </button>
      </section>

      <section className="panel">
        <h2>Join with an organisation code</h2>
        {onlineAvailable ? (
          <form onSubmit={submit}>
            <label className="field">
              Organisation code
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                autoComplete="off"
                required
              />
            </label>
            <label className="field">
              Your name or ID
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
            <button type="submit" disabled={busy}>
              {busy ? "Checking…" : "Join"}
            </button>
          </form>
        ) : (
          <p>Organisation login isn’t available on this version.</p>
        )}
        <p className="small">Your results will be saved and your organisation’s admin can see them.</p>
      </section>

      {onlineAvailable && (
        <p>
          <button type="button" className="link-button" onClick={onAdmin}>
            Admin login
          </button>
        </p>
      )}
    </main>
  );
}

export default Login;