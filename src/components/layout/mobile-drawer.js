"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { NavLink } from "./nav-link";

export function MobileDrawer({ links, groups, segments, brandName }) {
  const dialog = useRef(null);
  const close = () => dialog.current?.close();

  useEffect(() => {
    // Close on browser back/forward, and when the screen grows to desktop size.
    const desktop = window.matchMedia("(min-width: 64rem)");
    window.addEventListener("popstate", close);
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("popstate", close);
      desktop.removeEventListener("change", close);
    };
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => dialog.current.showModal()}
        aria-label="Open menu"
        className="inline-flex size-11 items-center justify-center rounded-xl border border-primary-line"
      >
        <Menu aria-hidden />
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onClick={(event) => (event.target === dialog.current || event.target.closest("a")) && close()}
        className="drawer m-0 ml-auto h-dvh max-h-none w-[min(22rem,88vw)] bg-surface text-ink shadow-2xl backdrop:bg-slate-950/60"
      >
        <div className="flex min-h-full flex-col p-5">
          <div className="flex items-center justify-between">
            <span className="font-extrabold">{brandName}</span>
            <button type="button" onClick={close} aria-label="Close menu" className="inline-flex size-11 items-center justify-center">
              <X aria-hidden />
            </button>
          </div>

          <ul className="mt-4 divide-y divide-primary-line">
            {links.map((link) =>
              link.menu ? (
                <li key={link.href}>
                  <details>
                    <summary className="py-3 font-semibold">{link.label}</summary>
                    <div className="space-y-4 pb-4 pl-3">
                      <Link href={link.href} className="block font-semibold text-primary">
                        All services
                      </Link>
                      {groups.map((group) => (
                        <div key={group.name}>
                          <p className="eyebrow text-xs">{group.name}</p>
                          {group.links.map((item) => (
                            <Link key={item.href} href={item.href} className="block py-2 text-sm">
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  </details>
                </li>
              ) : (
                <li key={link.href}>
                  <NavLink href={link.href} className="block py-3 font-semibold aria-[current=page]:text-primary">
                    {link.label}
                  </NavLink>
                </li>
              ),
            )}
            {segments.map((segment) => (
              <li key={segment.href}>
                <NavLink href={segment.href} className="block py-3 text-sm aria-[current=page]:text-primary">
                  {segment.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link href="/get-a-quote" className="btn btn-primary mt-6">
            Get a Quote
          </Link>
        </div>
      </dialog>
    </div>
  );
}
