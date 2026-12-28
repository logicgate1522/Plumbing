"use client";

import { ArrowRight, Pause, Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * Coverage drawn as a supply manifold: one main, one valved branch for each town.
 * Choosing a town turns its valve a quarter to open it and charges the branch.
 * While on screen it also steps through the towns by itself. The 3s timer is the CSS bar on the
 * sheet, so with motion turned off nothing advances.
 */
export function CoverageManifold({ towns }) {
  const [selected, setSelected] = useState(towns[0].slug);
  const board = useRef(null);
  const [inView, setInView] = useState(false);
  const [stopped, setStopped] = useState(false);
  // Held while someone is reading the sheet or working through the valves by keyboard.
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const playing = inView && !stopped && !hovered && !focused;
  const next = () => setSelected(towns[(towns.findIndex((item) => item.slug === selected) + 1) % towns.length].slug);

  // The main is charged when the board first comes into view.
  useEffect(() => {
    const node = board.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) node.dataset.charged = "true";
      },
      { threshold: 0.2 },
    );
    node.dataset.charged = "false";
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={board}
      className="manifold"
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      <div role="group" aria-label="Choose a town" className="manifold-run">
        <span aria-hidden className="manifold-main"><span className="bore" /></span>
        {towns.map((item) => (
          <button
            key={item.slug}
            type="button"
            className="branch"
            aria-pressed={item.slug === selected}
            onClick={() => setSelected(item.slug)}
          >
            <span aria-hidden className="branch-pipe"><span className="bore" /></span>
            <span aria-hidden className="valve"><span className="valve-lever" /></span>
            <span aria-hidden className="outlet" />
            <span className="branch-name">{item.name}</span>
          </button>
        ))}
      </div>

      <div
        aria-live={playing ? "off" : "polite"}
        className="town-sheet"
        onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <span aria-hidden className="timer">
          <span key={selected} style={{ animationPlayState: playing ? "running" : "paused" }} onAnimationEnd={next} />
        </span>
        {/* Every sheet shares one cell, so the page does not jump as the towns change. */}
        <div className="grid">
          {towns.map((town) => (
            <div key={town.slug} className="town-sheet-body" data-active={town.slug === selected}>
              <div className="space-y-3">
                <p className="sheet-label">{town.name}</p>
                <h3 className="text-2xl sm:text-3xl">{town.heading}</h3>
                <p className="text-muted">{town.local}</p>
                <Link href="/get-a-quote" className="btn btn-primary">
                  Request a quote in {town.name} <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
              <div className="space-y-5">
                <div>
                  <p className="sheet-label">Often requested</p>
                  <ul className="mt-2 divide-y divide-primary-line">
                    {town.services.map((service) => (
                      <li key={service.href}>
                        <Link href={service.href} className="flex min-h-11 items-center justify-between gap-3 font-bold hover:text-primary">
                          {service.name} <ArrowRight aria-hidden className="size-4 shrink-0 text-primary" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                {town.nearby.length > 0 && (
                  <div>
                    <p className="sheet-label">Areas close by</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {town.nearby.map((near) => (
                        <button key={near.slug} type="button" className="near" onClick={() => setSelected(near.slug)}>
                          {near.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <button type="button" className="autoplay" onClick={() => setStopped(!stopped)}>
          {stopped ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
          {stopped ? "Resume tour" : "Pause tour"}
        </button>
      </div>
    </div>
  );
}
