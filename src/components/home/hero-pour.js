"use client";

import { useLayoutEffect, useRef } from "react";
import { createWater } from "./water-shader";

// Once per page load: coming back to the home page from another page does not replay it.
let poured = false;

const SECONDS = 3;

/** A torrent pours over the hero and runs off again, leaving the hero behind it. */
export function HeroPour() {
  const veil = useRef(null);

  useLayoutEffect(() => {
    const node = veil.current;
    const stage = node.parentElement;
    let frame;
    let timer;
    let water;
    let listening = false;

    const stop = () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      if (listening) {
        window.removeEventListener("pointerdown", finish);
        window.removeEventListener("keydown", finish);
        window.removeEventListener("scroll", scrolled);
        listening = false;
      }
      water?.remove();
      water = undefined;
      delete node.dataset.running;
    };
    function finish() {
      poured = true;
      stop();
      node.dataset.done = "";
    }
    function scrolled() {
      if (window.scrollY > 250) finish();
    }

    if (poured || window.scrollY > 250 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    // With no WebGL there is no water to show, so just uncover the hero.
    water = createWater(node, getComputedStyle(node).backgroundColor);
    if (!water) {
      finish();
      return;
    }

    water.draw(0);
    node.dataset.running = "";
    stage.dataset.settle = "";

    // Any click, key or real scroll skips to the finished hero.
    window.addEventListener("pointerdown", finish);
    window.addEventListener("keydown", finish);
    window.addEventListener("scroll", scrolled, { passive: true });
    listening = true;

    // Timed by the clock, not by frames: a slow device shows fewer frames, never a longer wait.
    let start;
    const tick = (now) => {
      if (start === undefined) {
        start = now;
        // In case frames stop arriving, uncover the hero anyway.
        timer = setTimeout(finish, (SECONDS + 1) * 1000);
      }
      const elapsed = (now - start) / 1000;
      if (elapsed >= SECONDS) return finish();
      water.draw(elapsed);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return stop;
  }, []);

  return <div ref={veil} aria-hidden className="pour-veil" />;
}
