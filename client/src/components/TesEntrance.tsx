import React, { useEffect, useState } from "react";
import { TES_CLIENT_LOGO_SRC } from "./BrandMark";

const entranceKey = "tes-home-entrance-seen";

type TesEntranceProps = {
  forceOpen?: boolean;
};

type EntranceStage = "brand" | "clearing" | "tagline";

function shouldOpenEntrance() {
  if (typeof window === "undefined") return false;
  return window.sessionStorage.getItem(entranceKey) !== "true";
}

export default function TesEntrance({ forceOpen }: TesEntranceProps) {
  const [isOpen, setIsOpen] = useState(() => forceOpen ?? shouldOpenEntrance());
  const [isLeaving, setIsLeaving] = useState(false);
  const [stage, setStage] = useState<EntranceStage>("brand");

  useEffect(() => {
    if (!isOpen || forceOpen) return;

    window.sessionStorage.setItem(entranceKey, "true");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setIsOpen(false);
      return;
    }

    const clearBrandTimer = window.setTimeout(() => setStage("clearing"), 1550);
    const taglineTimer = window.setTimeout(() => setStage("tagline"), 2050);
    const leaveTimer = window.setTimeout(() => setIsLeaving(true), 4725);
    const closeTimer = window.setTimeout(() => setIsOpen(false), 5200);

    return () => {
      window.clearTimeout(clearBrandTimer);
      window.clearTimeout(taglineTimer);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(closeTimer);
    };
  }, [forceOpen, isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="tes-entrance fixed inset-0 z-[100] grid place-items-center bg-[var(--tes-deep)] px-6 text-[var(--tes-paper)]"
      data-leaving={isLeaving}
      data-stage={stage}
      role="status"
      aria-label="Opening Top Engineering Solutions"
    >
      <div className="relative flex max-w-2xl flex-col items-center text-center">
        <div
          className="tes-entrance-grid absolute inset-x-[-16vw] top-1/2 h-[60vh] -translate-y-1/2"
          aria-hidden="true"
        />
        <div
          className="tes-entrance-mark relative flex items-center gap-4"
          aria-hidden={stage !== "brand"}
        >
          <img
            className="size-16 object-contain sm:size-20"
            src={TES_CLIENT_LOGO_SRC}
            width={80}
            height={80}
            alt="Top Engineering Solutions logo"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
          />
          <div className="tes-entrance-wordmark text-left leading-none">
            <p className="font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.07em] text-[var(--tes-paper)] sm:text-4xl">
              TES
            </p>
            <p className="mt-2 whitespace-nowrap text-[0.51rem] font-bold tracking-[0.2em] text-[var(--tes-ice)] sm:text-[0.58rem]">
              TOP ENGINEERING SOLUTIONS
            </p>
          </div>
        </div>
        <div
          className="tes-entrance-rule relative mt-12 h-px w-16 bg-[var(--tes-orange)]"
          aria-hidden="true"
        />
        <p
          className="tes-entrance-tagline relative mt-8 font-['Space_Grotesk'] text-[clamp(2.15rem,7vw,4.7rem)] font-semibold leading-[0.9] tracking-[-0.065em] text-[var(--tes-paper)]"
          aria-hidden={stage !== "tagline"}
        >
          <span className="tes-entrance-tagline-word" data-order="0">
            Engineering
          </span>{" "}
          <span className="tes-entrance-tagline-word" data-order="1">
            built
          </span>
          <br />
          <span className="tes-entrance-tagline-word" data-order="2">
            on
          </span>{" "}
          <span
            className="tes-entrance-tagline-word text-[var(--tes-orange)]"
            data-order="3"
          >
            precision.
          </span>
        </p>
      </div>
    </div>
  );
}
