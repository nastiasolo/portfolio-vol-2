import { useEffect, useState } from "react";
import styles from "./Loader.module.css";

const COMMAND = "npm run portfolio";
const CHECKS = [
  { mark: "✓", text: "Loading a perfectly normal portfolio" },
  { mark: "✓", text: "Checking walls… OK" },
  { mark: "✓", text: "Checking floors… OK" },
  { mark: "?", text: "Checking elevator… what elevator?", odd: true },
];

const TYPE_SPEED = 45; // ms per letter
const CHECKS_START = COMMAND.length * TYPE_SPEED + 250;
const CHECK_GAP = 450; // time to read each line
const DONE_AT = 3000; // the elevator line gets a little longer
const LEAVE_AT = 3700; // always the same, however fast the page loads
const EXIT_TIME = 700;
const BAR_LENGTH = 20;

// A boot log that is a little too keen to say everything is fine.
export default function Loader() {
  const [isMounted, setIsMounted] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  useEffect(() => {
    const startedAt = performance.now();
    document.documentElement.style.overflow = "hidden";
    const unlock = setTimeout(() => {
      document.documentElement.style.overflow = "";
    }, LEAVE_AT);
    const unmount = setTimeout(() => setIsMounted(false), LEAVE_AT + EXIT_TIME);

    let frame = requestAnimationFrame(function tick() {
      const now = performance.now() - startedAt;
      setElapsed(now);
      if (now < LEAVE_AT) frame = requestAnimationFrame(tick);
    });

    return () => {
      clearTimeout(unlock);
      clearTimeout(unmount);
      cancelAnimationFrame(frame);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (!isMounted) return null;

  const time = reducedMotion ? Infinity : elapsed;
  const isDone = time >= DONE_AT;
  const isLeaving = elapsed >= LEAVE_AT;
  const typed = COMMAND.slice(0, Math.floor(time / TYPE_SPEED));
  const visibleChecks = CHECKS.filter(
    (_, index) => time >= CHECKS_START + index * CHECK_GAP,
  );
  // Reaches 99% just after the elevator line and hesitates there for a moment.
  const progress = isDone
    ? 100
    : Math.min(99, Math.round((99 * time) / (DONE_AT - 200)));
  const filled = Math.round((progress / 100) * BAR_LENGTH);

  return (
    <div
      className={`${styles.loader} ${isLeaving ? styles.leaving : ""} ${
        reducedMotion ? styles.calm : ""
      }`}
      role="status"
    >
      <span className={styles.srOnly}>
        {isDone ? "Loaded" : "Loading the portfolio"}
      </span>
      <div className={styles.terminal} aria-hidden="true">
        <p>
          <span className={styles.prompt}>&gt;_</span> {typed}
          {typed.length < COMMAND.length && <span className={styles.cursor} />}
        </p>
        {visibleChecks.map(({ mark, text, odd }) => (
          <p key={text} className={odd ? styles.odd : undefined}>
            <span className={styles.mark}>{mark}</span> {text}
          </p>
        ))}
        <p className={styles.progress}>
          [{"█".repeat(filled)}
          <span className={styles.empty}>
            {"░".repeat(BAR_LENGTH - filled)}
          </span>
          ] {progress}%
        </p>
        {isDone && (
          <p className={styles.done}>0 errors, 0 warnings (probably)</p>
        )}
      </div>
    </div>
  );
}
