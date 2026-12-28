"use client";

import { ArrowRight, Check, Phone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FaultView } from "./fault-view";

/** Choose where the trouble is, watch how it develops and see the matching service. */
export function LeakFinder({ spots, phone, phoneHref }) {
  const [selected, setSelected] = useState(spots[0].id);
  const spot = spots.find((item) => item.id === selected);

  return (
    <>
      <div role="group" aria-label="Where is the problem?" className="spot-tabs mb-4 flex flex-wrap justify-center gap-2">
        {spots.map((item) => (
          <button
            key={item.id}
            type="button"
            className="spot-chip"
            aria-pressed={item.id === selected}
            onClick={() => setSelected(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="finder-grid grid items-center gap-6">
        <div>
          <FaultView index={spots.indexOf(spot)} spot={spot} />
        </div>

        <div aria-live="polite" className="rounded-3xl bg-surface p-6 text-ink shadow-2xl">
          <div key={spot.id} className="finder-panel space-y-4">
            <p className="eyebrow">{spot.label}</p>
            <h3 className="text-2xl sm:text-3xl">{spot.service}</h3>
            <p className="text-muted">{spot.benefit}</p>
            <ul className="space-y-2">
              {spot.signs.map((sign) => (
                <li key={sign} className="flex gap-3">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-primary" /> {sign}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href={spot.href} className="btn btn-primary">
                See how we fix it <ArrowRight aria-hidden className="size-4" />
              </Link>
              <a href={phoneHref} className="btn btn-outline">
                <Phone aria-hidden className="size-4" /> {phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
