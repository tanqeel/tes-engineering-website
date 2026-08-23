import { useState } from "react";
import React from "react";

type ComparableOutput = { title: string; imageUrl: string; altText: string };

export default function OutputComparator({
  left,
  right,
  heading = "Compare selected project views",
}: {
  left: ComparableOutput;
  right: ComparableOutput;
  heading?: string;
}) {
  const [position, setPosition] = useState(50);
  return (
    <section className="border-y border-[var(--tes-line)] bg-[var(--tes-surface-soft)] py-14 text-[var(--tes-deep)] lg:py-20">
      <div className="container grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
        <div>
          <p className="tes-eyebrow !text-[var(--tes-deep)]">
            2D / 3D comparison
          </p>
          <h2 className="tes-display mt-4 text-4xl font-semibold leading-[0.93]">
            {heading}
          </h2>
          <p className="mt-5 max-w-md text-sm leading-6 text-[oklch(0.31_0.03_246)]">
            Move the divider to compare two approved views from the same project
            record. The labels describe the view type only; they do not imply an
            unverified project outcome.
          </p>
        </div>
        <div className="border border-[oklch(0.25_0.025_246_/_0.2)] bg-white p-2 sm:p-3">
          <div className="relative aspect-[1.45] overflow-hidden bg-[oklch(0.9_0.015_90)]">
            <img
              className="absolute inset-0 size-full object-contain mix-blend-multiply"
              src={right.imageUrl}
              alt={right.altText}
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                className="size-full object-contain mix-blend-multiply"
                src={left.imageUrl}
                alt=""
                aria-hidden="true"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-y-0 w-px bg-[var(--tes-orange)]"
              style={{ left: `${position}%` }}
            />
            <span className="absolute left-3 top-3 bg-[oklch(0.125_0.018_247_/_0.86)] px-2 py-1 text-[0.56rem] font-bold tracking-[0.12em] text-[var(--tes-on-surface)]">
              {left.title.toUpperCase()}
            </span>
            <span className="absolute right-3 top-3 bg-[oklch(0.125_0.018_247_/_0.86)] px-2 py-1 text-[0.56rem] font-bold tracking-[0.12em] text-[var(--tes-on-surface)]">
              {right.title.toUpperCase()}
            </span>
            <input
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              aria-label={`Compare ${left.title} with ${right.title}`}
              type="range"
              min="0"
              max="100"
              value={position}
              onChange={event => setPosition(Number(event.target.value))}
            />
          </div>
          <div className="grid gap-2 pt-3 text-[0.62rem] font-bold tracking-[0.1em] text-[var(--tes-cyan)] sm:grid-cols-2">
            <span>{left.title.toUpperCase()}</span>
            <span className="sm:text-right">{right.title.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
