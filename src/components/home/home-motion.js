"use client";

import { useEffect, useRef } from "react";

/** Water movement for the .home wrapper this sits in: scroll-driven and on-sight effects. */
export function HomeMotion() {
  const marker = useRef(null);

  useEffect(() => {
    const root = marker.current.closest(".home");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // An effect plays when its element comes well into view, and is reset once the element has
    // left the screen altogether, so it plays again on the next visit.
    const enter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) entry.target.setAttribute("data-wet", "");
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    const leave = new IntersectionObserver((entries) => {
      for (const entry of entries) if (!entry.isIntersecting) entry.target.removeAttribute("data-wet");
    });
    root.querySelectorAll("[data-splash], .section h2").forEach((node) => {
      enter.observe(node);
      leave.observe(node);
    });

    let cancelled = false;
    let cleanUp = () => {};

    // Loaded after the page is showing, so the library never delays the first view.
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const jobs = [...root.querySelectorAll("[data-job]")];
      const swells = root.querySelectorAll(".tide-swell");

      const context = gsap.context(() => {
        // Each run fills as its own stage moves up the screen, and empties on the way back.
        for (const job of jobs) {
          const state = { p: 0 };
          const draw = () => job.style.setProperty("--p", state.p.toFixed(3));
          draw();
          gsap.to(state, {
            p: 1,
            ease: "none",
            onUpdate: draw,
            scrollTrigger: {
              trigger: job.querySelector("[data-stage]") ?? job,
              start: job.dataset.start ?? "top 85%",
              end: job.dataset.end ?? "top 40%",
              scrub: 0.4,
            },
          });
        }

        // Waves rest low, swell a little with the speed of the scroll and settle smoothly.
        let settle;
        const move = (scaleY, duration, ease) => gsap.to(swells, { scaleY, duration, ease, overwrite: true });
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const speed = Math.min(Math.abs(self.getVelocity()) / 2500, 1);
            move(0.55 + speed * 0.35, 0.4, "power2.out");
            settle?.kill();
            settle = gsap.delayedCall(0.25, () => move(0.55, 1.2, "power2.out"));
          },
        });
      });
      root.dataset.live = "";

      // Opening a question or changing the chosen room moves everything below it.
      let timer;
      const resize = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      resize.observe(root);

      cleanUp = () => {
        clearTimeout(timer);
        resize.disconnect();
        context.revert();
        jobs.forEach((job) => job.style.removeProperty("--p"));
        delete root.dataset.live;
      };
    });

    return () => {
      cancelled = true;
      enter.disconnect();
      leave.disconnect();
      cleanUp();
    };
  }, []);

  return <span ref={marker} hidden />;
}
