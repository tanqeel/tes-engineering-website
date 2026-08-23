import { useEffect, useState } from "react";
import { documentScrollProgress } from "@/lib/scrollProgress";

export default function ScrollProgressIndicator() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      frame = 0;
      const root = document.documentElement;
      setProgress(
        documentScrollProgress(root.scrollTop, root.scrollHeight, root.clientHeight)
      );
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-[var(--tes-orange)] will-change-transform motion-reduce:transition-none"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}
