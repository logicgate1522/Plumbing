/*
 * One idea across the page: copper pipe carries water as you scroll, and each thing it reaches
 * comes alive. HomeMotion sets --p (0 to 1) on each [data-job] element and home.css draws every
 * stage from it. With no script, or with motion turned off, --p is unset: all shows finished.
 */

/** A length of pipe with water in it. `across` for a level run. */
export function Run({ className = "", across = false }) {
  return (
    <span aria-hidden className={`pipe line ${across ? "across" : ""} ${className}`}>
      <span className="water" />
    </span>
  );
}

/** One card fed from a pipe above it. Neighbouring cards join up into one main. */
export function Feed({ as: Tag = "div", children }) {
  return (
    <Tag className="feed" data-job data-start="top 88%" data-end="top 45%">
      <Run across className="feed-main" />
      <Run className="feed-drop" />
      <span aria-hidden className="fitting feed-join" />
      <span aria-hidden className="fitting feed-tee" />
      {children}
    </Tag>
  );
}

/** Plays one water effect over its content the first time it is seen. */
export function Effect({ kind, children }) {
  return (
    <div className={`fx fx-${kind}`} data-splash>
      {children}
      <span aria-hidden className="fx-layer">
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}

/** The small status label on the soldering section. */
export function JobTag({ doing, done }) {
  return (
    <p aria-hidden className="job-tag">
      <span className="job-doing">{doing}…</span>
      <span className="job-done">✓ {done}</span>
      <span className="job-bar" />
    </p>
  );
}
