"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, useState } from "react";

/**
 * Side by side on wide screens. Below that, one review at a time, so the section stays on one
 * screen however many there are.
 */
export function TestimonialDeck({ children }) {
  const items = Children.toArray(children);
  const [active, setActive] = useState(0);
  const [start, setStart] = useState(null);
  const step = (by) => setActive((index) => (index + by + items.length) % items.length);

  return (
    <div>
      <div
        className="deck grid gap-6 lg:grid-cols-3"
        onTouchStart={(event) => setStart(event.touches[0].clientX)}
        onTouchEnd={(event) => {
          const moved = event.changedTouches[0].clientX - start;
          if (Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
        }}
      >
        {items.map((item, index) => (
          <div key={item.key} className="deck-item" data-active={index === active}>
            {item}
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4 lg:hidden">
          <button type="button" className="deck-arrow" aria-label="Previous review" onClick={() => step(-1)}>
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          {/* A sight glass: the water shows how far through the reviews you are. */}
          <span aria-hidden className="deck-gauge">
            <span style={{ width: `${((active + 1) / items.length) * 100}%` }} />
          </span>
          <p aria-live="polite" className="text-sm font-bold tabular-nums">
            <span className="sr-only">Review </span>
            {active + 1} / {items.length}
          </p>
          <button type="button" className="deck-arrow" aria-label="Next review" onClick={() => step(1)}>
            <ChevronRight aria-hidden className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
