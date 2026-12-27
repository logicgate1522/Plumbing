"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

/** Underlines the trigger while any page listed in the menu is open. */
function CurrentMarker({ hrefs }) {
  if (!hrefs.includes(usePathname())) return null;
  return (
    <>
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" />
      <span className="sr-only">(current section)</span>
    </>
  );
}

export function MegaMenu({ label, groups, segments }) {
  const [state, setState] = useState("closed"); // closed | hover | click
  const container = useRef(null);
  const trigger = useRef(null);
  const open = state !== "closed";

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (!container.current.contains(event.target)) setState("closed");
    };
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      if (container.current.contains(document.activeElement)) trigger.current.focus();
      setState("closed");
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={container}
      onPointerEnter={(event) => event.pointerType === "mouse" && setState((s) => (s === "closed" ? "hover" : s))}
      onPointerLeave={(event) => event.pointerType === "mouse" && setState((s) => (s === "hover" ? "closed" : s))}
      onBlur={(event) => {
        if (event.relatedTarget && !container.current.contains(event.relatedTarget)) setState("closed");
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setState((s) => (s === "click" ? "closed" : "click"))}
        className="relative inline-flex h-20 items-center gap-1 font-semibold hover:text-primary"
      >
        {label}
        <ChevronDown aria-hidden className={`size-4 transition ${open ? "rotate-180" : ""}`} />
        <Suspense>
          <CurrentMarker
            hrefs={["/services", ...[...groups.flatMap((g) => g.links), ...segments].map((link) => link.href)]}
          />
        </Suspense>
      </button>

      {open && (
        <div
          id="services-menu"
          onClick={(event) => event.target.closest("a") && setState("closed")}
          className="menu-panel absolute inset-x-0 top-full border-y border-primary-line bg-surface shadow-2xl"
        >
          <div className="container-page grid max-h-[70vh] gap-8 overflow-y-auto py-8 lg:grid-cols-[repeat(4,1fr)_1.3fr]">
            {groups.map((group) => (
              <div key={group.name}>
                <p className="eyebrow mb-3 text-xs">{group.name}</p>
                <ul className="space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="block py-1.5 text-sm hover:text-primary">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="space-y-2 rounded-2xl bg-primary-soft p-4">
              {segments.map((segment) => (
                <Link key={segment.href} href={segment.href} className="block rounded-xl p-3 hover:bg-surface">
                  <span className="block text-sm font-bold">{segment.label}</span>
                  <span className="block text-xs text-muted">{segment.summary}</span>
                </Link>
              ))}
              <Link href="/services" className="btn btn-primary w-full">
                All services
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
