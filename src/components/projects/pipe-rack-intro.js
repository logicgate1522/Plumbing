const pipes = Array.from({ length: 14 }, (_, index) => index);

/** A rack of pipe covers the banner, then lifts away from the middle outwards. */
export function PipeRackIntro() {
  return (
    <div aria-hidden className="rack">
      {pipes.map((index) => (
        // Copper every third length, so the rack reads as stock and not as a shutter.
        <span key={index} className={index % 3 === 1 ? "copper" : ""} style={{ "--step": Math.floor(Math.abs(index - 6.5)) }} />
      ))}
    </div>
  );
}
