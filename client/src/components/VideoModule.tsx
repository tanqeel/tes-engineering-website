import { Pause, Play } from "lucide-react";
import React, { useEffect, useId, useRef, useState } from "react";

export default function VideoModule({
  title,
  caption,
  videoSrc,
  posterSrc,
  mediaDisclosure,
}: {
  title: string;
  caption: string;
  videoSrc: string;
  posterSrc: string;
  mediaDisclosure: "ai-assisted-representative";
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const captionId = useId();
  const descriptionId = useId();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => {
      const video = videoRef.current;
      if (!video) return;
      if (reduceMotion.matches) {
        video.pause();
        setPlaying(false);
        return;
      }
      void video
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    };
    updatePlayback();
    reduceMotion.addEventListener("change", updatePlayback);
    return () => reduceMotion.removeEventListener("change", updatePlayback);
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <figure className="relative overflow-hidden border border-[var(--tes-line)] bg-[var(--tes-deep)]">
      <video
        ref={videoRef}
        className="aspect-[1.45] w-full object-cover"
        muted
        loop
        playsInline
        preload="metadata"
        poster={posterSrc}
        aria-label="Muted representative TES workflow visual"
        aria-describedby={`${captionId} ${descriptionId}`}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      <div className="absolute inset-x-0 bottom-0 grid gap-3 bg-gradient-to-t from-[oklch(0.125_0.018_247_/_0.98)] via-[oklch(0.125_0.018_247_/_0.76)] to-transparent p-5 pt-20 sm:grid-cols-[1fr_auto] sm:items-end sm:p-6 sm:pt-24">
        <figcaption id={captionId}>
          <p className="text-[0.61rem] font-bold tracking-[0.13em] text-[var(--tes-orange)]">
            WORKFLOW VISUAL
          </p>
          <p className="mt-2 font-['Space_Grotesk'] text-xl font-semibold tracking-[-0.04em] text-[var(--tes-paper)]">
            {title}
          </p>
          <p className="mt-2 max-w-xl text-sm leading-5 text-[var(--tes-ice)]">
            {caption}
          </p>
          <p className="mt-3 text-[0.6rem] font-bold tracking-[0.12em] text-[var(--tes-orange-soft)]">
            {mediaDisclosure === "ai-assisted-representative"
              ? "AI-ASSISTED REPRESENTATIVE VISUAL · NOT PROJECT-SPECIFIC EVIDENCE"
              : "REPRESENTATIVE VISUAL · NOT PROJECT-SPECIFIC EVIDENCE"}
          </p>
          <p className="sr-only" id={descriptionId}>
            This is a muted, looping representative workflow visual. No audio is
            played or required to understand the surrounding workflow
            description.
          </p>
        </figcaption>
        <button
          className="grid size-11 place-items-center rounded-full border border-[var(--tes-line)] bg-[oklch(0.125_0.018_247_/_0.72)] text-[var(--tes-paper)] transition-colors hover:border-[var(--tes-ice)]"
          type="button"
          onClick={togglePlayback}
          aria-label={
            playing ? "Pause workflow visual" : "Play workflow visual"
          }
        >
          {playing ? (
            <Pause className="size-4" aria-hidden="true" />
          ) : (
            <Play className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </figure>
  );
}
