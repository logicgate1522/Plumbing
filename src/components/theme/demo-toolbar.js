"use client";

import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { STORAGE_KEY, colorPresets, fontChoices, readableColor } from "@/lib/theme";

const listeners = new Set();
let memory = null; // Used when the browser blocks storage.

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function read() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? memory;
  } catch {
    return memory;
  }
}

function parse(raw) {
  try {
    return JSON.parse(raw) ?? {};
  } catch {
    return {};
  }
}

function apply({ color, font, custom }) {
  const root = document.documentElement;
  root.dataset.color = color;
  root.dataset.font = font;
  if (color === "custom" && custom) root.style.setProperty("--primary", custom);
  else root.style.removeProperty("--primary");
}

function write(theme) {
  memory = theme ? JSON.stringify(theme) : null;
  try {
    if (memory) localStorage.setItem(STORAGE_KEY, memory);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {}
  listeners.forEach((listener) => listener());
}

export function DemoToolbar({ defaults }) {
  const saved = parse(useSyncExternalStore(subscribe, read, () => null));
  const theme = { ...defaults, ...saved };
  const [open, setOpen] = useState(false);
  const [adjusted, setAdjusted] = useState(false);

  const update = (changes) => {
    const next = { ...theme, ...changes };
    apply(next);
    write(next);
  };

  const pickCustom = (hex) => {
    const custom = readableColor(hex);
    setAdjusted(custom !== hex);
    update({ color: "custom", custom });
  };

  const reset = () => {
    setAdjusted(false);
    apply(defaults);
    write(null);
  };

  return (
    <section aria-label="Demo customisation" className="bg-slate-950 text-xs text-slate-200">
      <div className="container-page">
        <div className="flex items-center justify-between py-1.5 md:hidden">
          <span className="font-semibold">Demo preview</span>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="demo-controls"
            onClick={() => setOpen(!open)}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-600 px-3 py-1"
          >
            <SlidersHorizontal aria-hidden className="size-3.5" /> Customise
          </button>
        </div>

        <div
          id="demo-controls"
          className={`${open ? "flex" : "hidden"} flex-wrap items-center gap-x-6 gap-y-2 pb-2 md:flex md:py-1.5`}
        >
          <span className="hidden font-semibold md:inline">Demo preview</span>

          <fieldset className="flex flex-wrap items-center gap-1.5">
            <legend className="sr-only">Theme colour</legend>
            {colorPresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                title={preset.label}
                aria-label={`${preset.label} theme`}
                aria-pressed={theme.color === preset.id}
                onClick={() => {
                  setAdjusted(false);
                  update({ color: preset.id });
                }}
                style={{ backgroundColor: preset.hex }}
                className="size-6 rounded-full border border-white/40 aria-pressed:outline-2 aria-pressed:outline-offset-2 aria-pressed:outline-white"
              />
            ))}
            <label className="ml-2 flex items-center gap-1.5">
              Custom
              <input
                type="color"
                value={theme.custom ?? "#1765bd"}
                onChange={(event) => pickCustom(event.target.value)}
                className="h-6 w-8 rounded border-0 bg-transparent p-0"
              />
            </label>
          </fieldset>

          <label className="flex items-center gap-2">
            Font
            <select
              value={theme.font}
              onChange={(event) => update({ font: event.target.value })}
              className="rounded-md border border-slate-600 bg-slate-900 px-2 py-1"
            >
              {fontChoices.map((font) => (
                <option key={font.id} value={font.id}>
                  {font.label}
                </option>
              ))}
            </select>
          </label>

          <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 hover:text-white">
            <RotateCcw aria-hidden className="size-3.5" /> Reset
          </button>

          <span role="status" className="text-amber-300">
            {adjusted && theme.color === "custom" ? "Colour darkened to keep text readable." : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
