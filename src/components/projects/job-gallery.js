"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const noChanges = () => () => {};

/** Projects as job sheets, narrowed by sector or type of work. */
export function JobGallery({ jobs, groups, showSample }) {
  const [group, setGroup] = useState("All");
  const list = useRef(null);
  // Held until the scripts run, so early taps are not silently ignored.
  const ready = useSyncExternalStore(noChanges, () => true, () => false);
  const inGroup = (name) => jobs.filter((job) => name === "All" || job.groups.includes(name));
  const matches = inGroup(group);

  // A sheet is surveyed each time it scrolls into view, and reset once it has left the screen
  // altogether. Without this it simply shows finished.
  useEffect(() => {
    const enter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) entry.target.dataset.seen = "true";
      },
      { threshold: 0.3 },
    );
    const leave = new IntersectionObserver((entries) => {
      for (const entry of entries) if (!entry.isIntersecting) entry.target.dataset.seen = "false";
    });
    list.current.querySelectorAll(".job").forEach((node) => {
      enter.observe(node);
      leave.observe(node);
    });
    return () => {
      enter.disconnect();
      leave.disconnect();
    };
  }, [group]);

  return (
    <>
      <div role="group" aria-label="Filter" className="filters">
        {["All", ...groups].map((name) => (
          <button key={name} type="button" disabled={!ready} aria-pressed={group === name} onClick={() => setGroup(name)}>
            {name} <span>{inGroup(name).length}</span>
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{matches.length} {matches.length === 1 ? "result" : "results"}</p>

      <ul ref={list} className="jobs">
        {matches.map((job) => (
          <li key={job.slug}>
            <article className="job">
              {job.image && (
                <div className="job-photo">
                  <Image src={job.image.src} alt={job.image.alt} fill sizes="(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw" className="object-cover" />
                  <span aria-hidden className="survey" />
                  <span aria-hidden className="laser" />
                  <span className="job-sector">{job.sector}</span>
                </div>
              )}
              <div className="job-body">
                {showSample && job.isSample && <p className="job-sample">Sample project, representative image</p>}
                <h3 className="text-2xl">{job.title}</h3>
                <dl className="job-run">
                  <div>
                    <dt>Problem</dt>
                    <dd>{job.problem}</dd>
                  </div>
                  <div>
                    <dt>Result</dt>
                    <dd>{job.result}</dd>
                  </div>
                </dl>
                <p className="job-links">
                  <Link href={job.service.href}>{job.service.name}</Link>
                  {job.location && <Link href={job.location.href}>{job.location.name}</Link>}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
