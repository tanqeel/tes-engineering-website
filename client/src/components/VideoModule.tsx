import { Pause, Play } from "lucide-react";
import React, { useEffect, useId, useRef, useState } from "react";

type VideoModuleProps = {
  title: string;
  caption: string;
  videoSrc: string;
  posterSrc: string;
  mediaDisclosure?: "ai-assisted-representative";
  variant?: "loop" | "complete";
  durationLabel?: string;
};

export default function VideoModule({
  title,
  caption,
  videoSrc,
  posterSrc,
  mediaDisclosure,
  variant = "loop",
  durationLabel,
}: VideoModuleProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const captionId = useId();
  const descriptionId = useId();
  const [playing, setPlaying] = useState(false);
  const isComplete = variant === "complete";

  useEffect(() => {
    if (isComplete) return;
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
  }, [isComplete]);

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
    <figure className={`${isComplete ? "border-[var(--tes-line)]" : "tes-inverse-surface border-[var(--tes-line-on-inverse)]"} overflow-hidden border`}>
      <video
        ref={videoRef}
        className="aspect-video w-full bg-[var(--tes-deep)] object-cover"
        muted={isComplete ? undefined : true}
        loop={isComplete ? undefined : true}
        playsInline
        controls={isComplete}
        preload="metadata"
        poster={posterSrc}
        aria-label={
          isComplete ? `${title} complete video` : "TES workflow visual"
        }
        aria-describedby={`${captionId} ${descriptionId}`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={videoSrc} type="video/mp4" />
        Your browser does not support HTML video playback.
      </video>
      <figcaption
        className={
          isComplete
            ? "grid gap-3 border-t border-[var(--tes-line)] p-5 sm:grid-cols-[1fr_auto] sm:items-end sm:p-6"
            : "tes-inverse-copy relative -mt-32 grid gap-3 bg-gradient-to-t from-[oklch(0.125_0.018_247_/_0.98)] via-[oklch(0.125_0.018_247_/_0.76)] to-transparent p-5 pt-20 sm:grid-cols-[1fr_auto] sm:items-end sm:p-6 sm:pt-24"
        }
        id={captionId}
      >
        <div>
          <p className="text-[0.61rem] font-bold tracking-[0.13em] text-[var(--tes-orange)]">
            {isComplete ? "COMPLETE TES DEMONSTRATION" : "WORKFLOW VISUAL"}
          </p>
          <p className={`mt-2 font-['Space_Grotesk'] text-xl font-semibold tracking-[-0.04em] ${isComplete ? "text-[var(--tes-on-surface)]" : "text-[var(--tes-on-inverse)]"}`}>
            {title}
          </p>
          <p className={`mt-2 max-w-xl text-sm leading-5 ${isComplete ? "text-[var(--tes-muted)]" : "text-[var(--tes-muted-on-inverse)]"}`}>
            {caption}
          </p>
          {durationLabel && (
            <p className="mt-3 text-[0.6rem] font-bold tracking-[0.12em] text-[var(--tes-cyan)]">
              {durationLabel} · USE PLAYER CONTROLS FOR AUDIO, SEEKING, AND
              FULLSCREEN
            </p>
          )}
          {mediaDisclosure && (
            <p className="mt-3 text-[0.6rem] font-bold tracking-[0.12em] text-[var(--tes-orange-soft)]">
              REPRESENTATIVE WORKFLOW VISUAL
            </p>
          )}
          <p className="sr-only" id={descriptionId}>
            {isComplete
              ? `${title}. ${caption} The video includes its own player controls and audio.`
              : "This is a muted looping workflow visual. No audio is required to understand the surrounding workflow description."}
          </p>
        </div>
        {!isComplete && (
          <button
            className="grid size-11 place-items-center rounded-full border border-[var(--tes-line-on-inverse)] bg-[var(--tes-inverse-surface)] text-[var(--tes-on-inverse)] transition-colors hover:border-[var(--tes-accent-on-inverse)]"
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
        )}
      </figcaption>
    </figure>
  );
}
