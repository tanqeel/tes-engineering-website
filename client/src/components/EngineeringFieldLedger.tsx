import type { HeroMedia } from "@/content/heroMedia";
import React from "react";
import { Crosshair, Ruler, ScanLine } from "lucide-react";

type EngineeringFieldLedgerProps = {
  media: readonly HeroMedia[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export default function EngineeringFieldLedger({
  media,
  activeIndex,
  onSelect,
}: EngineeringFieldLedgerProps) {
  const activeMedia = media[activeIndex];

  if (!activeMedia) return null;

  return (
    <aside
      className="tes-field-ledger self-end"
      aria-label="TES engineering field ledger"
    >
      <div className="tes-field-ledger__head">
        <div>
          <p className="tes-field-ledger__kicker">FIELD SHEET / 001</p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-xl font-semibold tracking-[-0.05em] text-[var(--tes-on-surface)]">
            Live project context
          </h2>
        </div>
        <Crosshair
          className="size-5 text-[var(--tes-orange)]"
          aria-hidden="true"
        />
      </div>

      <dl className="tes-field-ledger__facts">
        <div>
          <dt>
            <ScanLine className="size-3.5" aria-hidden="true" /> DISCIPLINE
          </dt>
          <dd>STRUCTURAL STEEL</dd>
        </div>
        <div>
          <dt>
            <Ruler className="size-3.5" aria-hidden="true" /> VIEW MODE
          </dt>
          <dd>
            {activeMedia.type === "video" ? "WORKFLOW STUDY" : "PROJECT OUTPUT"}
          </dd>
        </div>
      </dl>

      <div className="tes-field-ledger__active" aria-live="polite">
        <p className="text-[0.61rem] font-bold tracking-[0.14em] text-[var(--tes-orange)]">
          MEDIA / {String(activeIndex + 1).padStart(2, "0")}
        </p>
        <p className="mt-3 font-['Space_Grotesk'] text-lg font-semibold leading-[1.05] tracking-[-0.045em] text-[var(--tes-on-surface)]">
          {activeMedia.title}
        </p>
        <p className="mt-2 text-sm leading-5 text-[var(--tes-muted)]">
          {activeMedia.detail}
        </p>
      </div>

      <div
        className="mt-5 grid grid-cols-4 gap-2 p-5 pt-0"
        aria-label="Choose hero project media"
      >
        {media.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(index)}
            className={`tes-field-ledger__selector ${index === activeIndex ? "is-active" : ""}`}
            aria-label={`Show ${item.title}`}
            aria-pressed={index === activeIndex}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
