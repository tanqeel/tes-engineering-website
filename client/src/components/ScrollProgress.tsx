import React, { useEffect, useState } from "react";
import { calculateScrollProgress } from "@/lib/scrollProgress";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let animationFrameId: number | null = null;

    const updateProgress = () => {
      animationFrameId = null;
      const { clientHeight, scrollHeight, scrollTop } = document.documentElement;

      setProgress(
        calculateScrollProgress(scrollTop, scrollHeight, clientHeight)
      );
    };

    const scheduleUpdate = () => {
      if (animationFrameId === null) {
        animationFrameId = window.requestAnimationFrame(updateProgress);
      }
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);

      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-[var(--tes-orange)] opacity-85 [will-change:transform]"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}
