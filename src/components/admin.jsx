import { useEffect, useState } from "react";
import { LEVELS } from "../data/levels";
import { summarisePlayer } from "../logic/adminResults";
import { getAdminOrganisation, signInAdmin, signOutAdmin, loadPlayers } from "../lib/api";
import AdminLogin from "./adminlogin";
import AdminDashboard from "./admindashboard";
import AdminReport from "./adminreport";

// Looks after the whole admin area: sign in, the results list, and the print view.
function Admin({ onExit }) {
  // "checking" while we look for an existing session, then "signedOut" or "ready".
  const [status, setStatus] = useState("checking");
  const [organisation, setOrganisation] = useState(null);
  const [players, setPlayers] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [startupError, setStartupError] = useState("");

  useEffect(() => {
    let cancelled = false;
    getAdminOrganisation()
      .then(async (org) => {
        if (cancelled) return;
        if (!org) {
          setStatus("signedOut");
          return;
        }
        const list = await loadPlayers();
        if (cancelled) return;
        setOrganisation(org);
        setPlayers(list);
        setStatus("ready");
      })
      .catch((err) => {
        if (cancelled) return;
        setStartupError(err.message);
        setStatus("signedOut");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSignIn = async (email, password) => {
    const org = await signInAdmin(email, password);
    const list = await loadPlayers();
    setOrganisation(org);
    setPlayers(list);
    setStatus("ready");
  };

  const refresh = async () => {
    try {
      setPlayers(await loadPlayers());
    } catch (err) {
      setStartupError(err.message);
    }
  };

  const signOut = async () => {
    await signOutAdmin();
    onExit();
  };

  if (status === "checking") {
    return (
      <div className="page">
        <main className="auth">
          <p className="muted" role="status">Loading…</p>
        </main>
      </div>
    );
  }

  if (status === "signedOut") {
    return <AdminLogin onSignIn={handleSignIn} onBack={onExit} initialError={startupError} />;
  }

  const summaries = players.map((p) => summarisePlayer(p, LEVELS));
  const selected = summaries.find((s) => s.id === selectedId);

  if (selected) {
    return (
      <AdminReport
        organisationName={organisation.name}
        summary={selected}
        onBack={() => setSelectedId(null)}
      />
    );
  }

  return (
    <AdminDashboard
      organisationName={organisation.name}
      summaries={summaries}
      levels={LEVELS}
      onSelect={setSelectedId}
      onRefresh={refresh}
      onSignOut={signOut}
    />
  );
}

export default Admin;