export function SectionHeading({ eyebrow, title, text, center = false }) {
  return (
    <div className={`reveal mb-10 max-w-2xl space-y-3 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      {text && <p className="text-lg text-muted">{text}</p>}
    </div>
  );
}
