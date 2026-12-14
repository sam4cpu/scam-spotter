import { useEffect, useId, useRef, useState } from "react";
import { REASONS } from "../data/reasons";
import {
  AlarmIcon,
  ChevronDownIcon,
  DotsIcon,
  FlagFilledIcon,
  FlagIcon,
  GiftIcon,
  IdCardIcon,
  LinkIcon,
  PaperclipIcon,
  ReplyIcon,
  UserXIcon,
} from "./icons";

// An icon for each report reason. A reason without an icon gets the "…" icon.
const REASON_ICONS = {
  "The sender address looks wrong": UserXIcon,
  "The link looks suspicious": LinkIcon,
  "It asks for personal details or money": IdCardIcon,
  "It pressures me to act fast": AlarmIcon,
  "It sounds too good to be true": GiftIcon,
  "It has an unexpected attachment": PaperclipIcon,
};

// The Report button and its list of reasons. Choosing a reason reports the email.
function ReportMenu({ onChoose }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);
  const listRef = useRef(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector("button")?.focus();

    const closeOnOutsideClick = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div className="report-menu" ref={wrapRef}>
      <button
        ref={buttonRef}
        type="button"
        className="btn btn-secondary"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        <FlagIcon /> Report <ChevronDownIcon size={14} />
      </button>

      {open && (
        <div className="report-popover" id={listId} ref={listRef}>
          <p className="report-popover-title">Why are you reporting this?</p>
          <p className="report-popover-sub">Choose the strongest reason.</p>
          <ul>
            {REASONS.map((reason) => {
              const Icon = REASON_ICONS[reason] || DotsIcon;
              return (
                <li key={reason}>
                  <button
                    type="button"
                    className="reason-option"
                    onClick={() => {
                      setOpen(false);
                      onChoose(reason);
                    }}
                  >
                    <Icon /> {reason}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="report-popover-foot">Your report is saved as soon as you choose a reason.</p>
        </div>
      )}
    </div>
  );
}

// Right pane: the open email, with the Report control on the right.
// Links show their real address on hover but cannot be opened.
function Email({ email, reportedReason, onReport, onUnreport }) {
  const name = email.sender.split("<")[0].trim();
  const address = email.sender.match(/<([^>]+)>/)?.[1];
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <section className="email-view" aria-label="Open email">
      <div className="email-top">
        <h2 className="email-subject">{email.subject}</h2>
        {reportedReason ? (
          <span className="report-pill">
            <FlagFilledIcon /> Reported
          </span>
        ) : (
          <ReportMenu key={email.id} onChoose={(reason) => onReport(email.id, reason)} />
        )}
      </div>

      <div className="email-meta">
        <span className="avatar avatar-lg" aria-hidden="true">
          {initials}
        </span>
        <div>
          <p className="email-from-name">{name}</p>
          <p className="email-from-address">
            <span className="visually-hidden">From: </span>
            {address ? `<${address}>` : email.sender}
          </p>
          <p className="email-to">To: You</p>
        </div>
      </div>

      {reportedReason && (
        <div className="report-bar">
          <FlagFilledIcon />
          <p className="report-status">Report saved · {reportedReason}</p>
          <button type="button" className="btn-text" onClick={() => onUnreport(email.id)}>
            Remove report
          </button>
        </div>
      )}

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

      <p className="reply-disabled">
        <ReplyIcon size={14} /> Reply disabled in this simulation
      </p>
    </section>
  );
}

export default Email;
