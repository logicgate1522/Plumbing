"use client";

import { Search } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

const noChanges = () => () => {};

/**
 * Filter buttons, optional search and paging over server-rendered cards.
 * `items`: [{ key, group, search, node }]
 */
export function Filterable({ items, groups = [], searchLabel, pageSize = 100, className }) {
  const [group, setGroup] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  // Held until the scripts run, so early typing and taps are not silently ignored.
  const ready = useSyncExternalStore(noChanges, () => true, () => false);

  const matches = items.filter(
    (item) =>
      (group === "All" || [item.group].flat().includes(group)) &&
      (!query || item.search.toLowerCase().includes(query.trim().toLowerCase())),
  );
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  const current = Math.min(page, pages);

  return (
    <div className="space-y-8">
      {groups.length > 0 && (
        <div role="group" aria-label="Filter" className="flex flex-wrap gap-2">
          {["All", ...groups].map((name) => (
            <button
              key={name}
              type="button"
              disabled={!ready}
              aria-pressed={group === name}
              onClick={() => {
                setGroup(name);
                setPage(1);
              }}
              className="btn border-primary-line text-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-white"
            >
              {name}
            </button>
          ))}
        </div>
      )}

      {searchLabel && (
        <label className="block max-w-md font-semibold">
          {searchLabel}
          <span className="relative mt-1 block">
            <Search aria-hidden className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              type="search"
              disabled={!ready}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              className="field mt-0! pl-12!"
            />
          </span>
        </label>
      )}

      <p role="status" className="sr-only">{matches.length} {matches.length === 1 ? "result" : "results"}</p>
      {matches.length === 0 ? (
        <p className="text-muted">Nothing matches. Try another search or filter.</p>
      ) : (
        <ul className={className}>
          {matches.slice((current - 1) * pageSize, current * pageSize).map((item) => (
            <li key={item.key} className="grid">{item.node}</li>
          ))}
        </ul>
      )}

      {pages > 1 && (
        <nav aria-label="Pages" className="flex justify-center gap-2">
          {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
            <button
              key={number}
              type="button"
              aria-current={number === current ? "page" : undefined}
              onClick={() => setPage(number)}
              className="btn border-primary-line aria-[current=page]:bg-primary aria-[current=page]:text-white"
            >
              {number}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
