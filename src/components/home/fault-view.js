"use client";

import { useEffect, useRef, useState } from "react";
import { createCutaway } from "./fault-shader";

// When the second and third stage captions take over, matching the growth in the shader.
const STAGE_TIMES = [2.6, 5];

/** The chosen fault developing in close-up, with what is happening written under it. */
export function FaultView({ index, spot }) {
  const canvas = useRef(null);
  const cutaway = useRef(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    cutaway.current ??= createCutaway(canvas.current);
    const view = cutaway.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame;
    let start;

    const tick = (now) => {
      start ??= now;
      const seconds = still ? 8 : (now - start) / 1000;
      view?.draw(index, seconds);
      setStage(STAGE_TIMES.filter((time) => seconds >= time).length);
      if (!still) frame = requestAnimationFrame(tick);
    };

    // Only drawn while on screen. Once it has left the screen, the fault starts over.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) start = undefined;
      else frame = requestAnimationFrame(tick);
    });
    observer.observe(canvas.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [index]);

  return (
    <figure className="overflow-hidden rounded-3xl border border-white/15 bg-slate-950/50 shadow-2xl">
      <div className="relative aspect-[8/5]">
        <canvas ref={canvas} role="img" aria-label={`Cutaway: ${spot.stages.join(", then ")}`} className="absolute inset-0 size-full" />
        <span aria-hidden className="fault-marker" data-shown={stage > 0} style={{ left: `${spot.mark[0]}%`, top: `${spot.mark[1]}%` }} />
        <span className="absolute left-3 top-3 rounded-full bg-slate-950/75 px-3 py-1 text-xs font-bold text-white">
          {spot.fault}
        </span>
      </div>
      <ol className="grid grid-cols-3 gap-px border-t border-white/15 bg-white/10">
        {spot.stages.map((text, step) => (
          <li key={text} className="fault-stage" data-reached={step <= stage}>
            <span aria-hidden className="text-xs font-bold text-sky-300">0{step + 1}</span>
            {text}
          </li>
        ))}
      </ol>
    </figure>
  );
}
