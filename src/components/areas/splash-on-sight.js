"use client";

import { useEffect, useRef } from "react";

/** Plays each water effect as it comes into view, and resets it once it has left the screen. */
export function SplashOnSight() {
  const marker = useRef(null);

  useEffect(() => {
    const root = marker.current.parentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const enter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) entry.target.setAttribute("data-wet", "");
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    const leave = new IntersectionObserver((entries) => {
      for (const entry of entries) if (!entry.isIntersecting) entry.target.removeAttribute("data-wet");
    });
    root.querySelectorAll("[data-splash]").forEach((node) => {
      enter.observe(node);
      leave.observe(node);
    });
    root.dataset.live = "";
    return () => {
      enter.disconnect();
      leave.disconnect();
      delete root.dataset.live;
    };
  }, []);

  return <span ref={marker} hidden />;
}
