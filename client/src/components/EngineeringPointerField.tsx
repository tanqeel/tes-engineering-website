import React, { useEffect } from "react";

export default function EngineeringPointerField() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyState = () => {
      const enabled = finePointer.matches && !reducedMotion.matches;
      document.documentElement.dataset.tesPointer = enabled ? "ready" : "off";
      if (!enabled) {
        delete document.documentElement.dataset.tesPointerZone;
      }
    };

    const updatePointer = (event: PointerEvent) => {
      if (!finePointer.matches || reducedMotion.matches) return;
      document.documentElement.style.setProperty(
        "--tes-pointer-x",
        `${event.clientX}px`
      );
      document.documentElement.style.setProperty(
        "--tes-pointer-y",
        `${event.clientY}px`
      );
      document.documentElement.dataset.tesPointer = "active";
      const interactive = (event.target as HTMLElement | null)?.closest(
        "a, button, .tes-project-card, .tes-tech-card"
      );
      document.documentElement.dataset.tesPointerZone = interactive
        ? "interactive"
        : "field";
    };

    applyState();
    window.addEventListener("pointermove", updatePointer, { passive: true });
    finePointer.addEventListener("change", applyState);
    reducedMotion.addEventListener("change", applyState);
    return () => {
      window.removeEventListener("pointermove", updatePointer);
      finePointer.removeEventListener("change", applyState);
      reducedMotion.removeEventListener("change", applyState);
      delete document.documentElement.dataset.tesPointer;
      delete document.documentElement.dataset.tesPointerZone;
    };
  }, []);

  return <div className="tes-pointer-field" aria-hidden="true" />;
}
