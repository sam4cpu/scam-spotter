import { useState, useEffect, useRef } from "react";
import { formatTime } from "../logic/formatTime";
import { ClockIcon } from "./icons";

// Counts down from the real clock, not from the number of ticks, so the time
// stays correct even if the browser slows the timer in a background tab.
function Timer({ duration, onTimeUp }) {
  const [secondsLeft, setSecondsLeft] = useState(duration);

  // Keep the latest onTimeUp in a ref, so the interval below doesn't restart
  // every time the parent re-renders (for example when an email is reported).
  const onTimeUpRef = useRef(onTimeUp);
  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  });

  useEffect(() => {
    const endTime = Date.now() + duration * 1000;
    const id = setInterval(() => {
      const left = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) {
        clearInterval(id);
        onTimeUpRef.current();
      }
    }, 250);
    return () => clearInterval(id); // cleanup: stops the timer when the level ends
  }, [duration]);

  return (
    <div className={"timer" + (secondsLeft <= 60 ? " timer-low" : "")} role="timer" aria-live="off">
      <ClockIcon size={18} />
      <span className="visually-hidden">Time left: </span>
      <span className="timer-value">{formatTime(secondsLeft)}</span>
      <span className="timer-label" aria-hidden="true">left</span>
    </div>
  );
}

export default Timer;