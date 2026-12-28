// Eight bolts, released in the cross pattern a fitter would use.
const order = [0, 4, 2, 6, 1, 5, 3, 7];

/** A bolted blind flange covers the banner, comes apart and opens onto it. Plays once per visit. */
export function FlangeIntro() {
  return (
    <div aria-hidden className="intro">
      <span className="intro-plate" />
      <svg viewBox="-100 -100 200 200" className="intro-flange">
        <circle className="intro-disc" r="92" />
        <circle className="intro-track" r="97" />
        <circle className="intro-progress" r="97" pathLength="1" transform="rotate(-90)" />
        <circle className="intro-face" r="52" />
        <circle className="intro-groove" r="42" />
        <circle className="intro-groove" r="30" />
        {order.map((position, turn) => (
          <g key={position} transform={`rotate(${position * 45}) translate(0 -72)`}>
            <circle className="intro-seat" r="12" />
            <g className="intro-bolt" style={{ "--turn": turn }}>
              <path d="M-5-8.7H5L10 0 5 8.7H-5L-10 0Z" />
              <circle r="3.5" />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
