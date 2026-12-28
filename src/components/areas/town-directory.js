"use client";

import { ArrowRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";

const noChanges = () => () => {};

/** Every town as a card, narrowed by the search box. */
export function TownDirectory({ towns }) {
  const [query, setQuery] = useState("");
  const input = useRef(null);
  // Held until the scripts run, so early typing is not silently ignored.
  const ready = useSyncExternalStore(noChanges, () => true, () => false);
  const term = query.trim().toLowerCase();
  const matches = towns.filter((town) => town.name.toLowerCase().includes(term));

  return (
    <>
      <div className="finder-bar">
        <label className="finder-field">
          <span aria-hidden className="finder-icon"><Search className="size-5" /></span>
          <span className="sr-only">Search towns</span>
          <input
            ref={input}
            type="search"
            placeholder="Type your town name"
            autoComplete="off"
            disabled={!ready}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              className="finder-clear"
              onClick={() => {
                setQuery("");
                input.current.focus();
              }}
            >
              <X aria-hidden className="size-5" />
            </button>
          )}
        </label>
        <p role="status" className="finder-count">
          {term ? `${matches.length} of ${towns.length} towns` : `${towns.length} towns covered`}
        </p>
      </div>

      {matches.length === 0 ? (
        <p className="mt-8 text-center text-muted">
          Nothing matches. <Link href="/contact" className="font-bold text-primary underline">Send us your postcode</Link> and we will confirm.
        </p>
      ) : (
        <ul className="register">
          {matches.map((town) => (
            <li key={town.slug}>
              <Link href={`/service-areas/${town.slug}`} className="town-card">
                <span className="flex items-center gap-3">
                  <span aria-hidden className="union" />
                  <span className="text-2xl font-extrabold">{town.name}</span>
                </span>
                <span className="town-card-intro">{town.intro}</span>
                <span className="town-card-services">
                  {town.services.map((service) => <span key={service}>{service}</span>)}
                </span>
                <span className="town-card-more">
                  View {town.name} <ArrowRight aria-hidden className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
