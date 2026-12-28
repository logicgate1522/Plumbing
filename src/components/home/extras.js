
// Scale marks every 20 degrees, from the 7 o'clock end round to the 5 o'clock end.
const marks = Array.from({ length: 11 }, (_, index) => index * 20 - 100);

/** A dial gauge: the needle rises when the water reaches it. */
export function Gauge() {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className="gauge">
      <circle className="gauge-face" cx="50" cy="50" r="45" />
      {marks.map((angle) => (
        <path key={angle} className="gauge-mark" d="M50 12v7" transform={`rotate(${angle} 50 50)`} />
      ))}
      <path className="gauge-needle" d="M47.5 56 50 18l2.5 38z" />
      <circle className="gauge-hub" cx="50" cy="50" r="6" />
    </svg>
  );
}

/** The four steps as joints along one pipe, soldered one after another. */
export function PipeSteps({ steps }) {
  return (
    <div className="steps" data-stage>
      <span aria-hidden className="pipe steps-pipe">
        <span className="water" />
      </span>
      <span aria-hidden className="torch">
        <svg viewBox="0 0 60 96">
          <rect className="torch-tank" x="2" y="6" width="34" height="46" rx="11" />
          <rect className="torch-label" x="2" y="22" width="34" height="13" />
          <rect className="torch-shine" x="8" y="10" width="5" height="38" rx="2.5" />
          <path className="torch-neck" d="M19 6V3h15c9 0 12 6 12 14v30c0 9-16 8-16 17" />
          <circle className="torch-knob" cx="46" cy="28" r="6" />
          <rect className="torch-nozzle" x="23" y="60" width="14" height="11" rx="2" />
          <g className="flame">
            <path d="M30 71c9 8 9 15 0 25-9-10-9-17 0-25z" />
            <path className="flame-core" d="M30 72c4 5 4 9 0 15-4-6-4-10 0-15z" />
          </g>
        </svg>
      </span>
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {steps.map((step, index) => (
          <li key={step.title} className="step flex flex-col items-center gap-3 text-center" style={{ "--at": index / (steps.length - 1 || 1) }}>
            <span className="step-joint">{index + 1}</span>
            <h3 className="text-xl">{step.title}</h3>
            <p className="max-w-xs text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
