// Every wavelength divides 1440, half the drawing, so sliding by half repeats without a join.
const wave = (level, rise, length) => {
  let path = `M0 ${level}`;
  for (let x = 0; x < 2880; x += length) {
    path += `C${x + length / 6} ${level - rise} ${x + length / 3} ${level - rise} ${x + length / 2} ${level}`;
    path += `S${x + (length * 5) / 6} ${level + rise} ${x + length} ${level}`;
  }
  return `${path}V100H0Z`;
};

// Back to front. Different lengths keep the three from moving as one shape.
const layers = [wave(42, 30, 480), wave(52, 24, 720), wave(66, 20, 360)];

/** A section whose top edge is moving water in the section's own colour. */
export function Flood({ tone = "plain", children }) {
  return (
    <div className={`flood flood-${tone}`}>
      <div aria-hidden className="tide">
        <div className="tide-swell">
          {layers.map((path) => (
            <svg key={path} viewBox="0 0 2880 100" preserveAspectRatio="none">
              <path d={path} />
            </svg>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}
