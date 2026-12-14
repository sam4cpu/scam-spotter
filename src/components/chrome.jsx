import { MailIcon, CheckIcon } from "./icons";

// The bar along the top of every screen. Anything passed as children
// (a player name, a Sign out button) sits on the right.
export function AppHeader({ children }) {
  return (
    <header className="topbar">
      <div className="brand">
        <MailIcon size={20} />
        <span className="brand-mark">SS</span>
        <span className="brand-name">Scam Spotter</span>
        <span className="brand-tag">Phishing practice</span>
      </div>
      {children && <div className="topbar-end">{children}</div>}
    </header>
  );
}

const STEPS = ["Choose a level", "Get ready", "Practice inbox", "Your results"];

// Shows where the player is in the journey. current is 1 to 4.
export function Stepper({ current, playerLabel }) {
  return (
    <nav className="stepper" aria-label="Progress">
      <ol>
        {STEPS.map((label, i) => {
          const n = i + 1;
          const state = n < current ? "done" : n === current ? "current" : "todo";
          return (
            <li
              key={label}
              className={`step step-${state}`}
              aria-current={state === "current" ? "step" : undefined}
            >
              <span className="step-dot">{state === "done" ? <CheckIcon size={12} /> : n}</span>
              <span className="step-label">{label}</span>
            </li>
          );
        })}
      </ol>
      {playerLabel && <span className="stepper-player">{playerLabel}</span>}
    </nav>
  );
}

// Initials for the round avatar, e.g. "Sam Patel (Acme)" becomes "SP".
export function Avatar({ name }) {
  const initials =
    name
      .replace(/\(.*\)/, "")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "?";
  return (
    <span className="avatar" aria-hidden="true">
      {initials}
    </span>
  );
}
