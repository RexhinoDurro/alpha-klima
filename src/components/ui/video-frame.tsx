"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/content/media";
import { PauseIcon, PlayIcon } from "./icons";

type Props = {
  video: Video;
  /** Accessible description of what the clip shows. */
  label: string;
  pauseLabel: string;
  playLabel: string;
  className?: string;
  priority?: boolean;
  /** Put the pause control top-right when something overlaps the bottom of the frame. */
  controlsTop?: boolean;
};

/**
 * Muted, looping stock clip with a visible pause control. Loads when it comes
 * near the viewport; visitors who prefer reduced motion see the poster.
 */
export function VideoFrame({ video, label, pauseLabel, playLabel, className = "", priority = false, controlsTop = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused) {
          if (!el.src) el.src = video.mp4;
          el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else if (!entry.isIntersecting) {
          el.pause();
          setPlaying(false);
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [video.mp4, userPaused]);

  function toggle() {
    const el = ref.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
      setUserPaused(true);
    } else {
      if (!el.src) el.src = video.mp4;
      el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      setUserPaused(false);
    }
  }

  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-surface-2 ${className}`}>
      <video
        ref={ref}
        className="absolute inset-0 size-full object-cover"
        poster={video.poster}
        muted
        loop
        playsInline
        preload={priority ? "auto" : "none"}
        aria-label={label}
      />
      <button
        type="button"
        onClick={toggle}
        className={`absolute right-3 ${controlsTop ? "top-3" : "bottom-3"} z-20 grid size-11 place-items-center rounded-full bg-bg/90 text-ink shadow-float transition-transform duration-150 active:scale-95 focus-visible:outline-offset-0 focus-visible:outline-ink`}
      >
        {playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
        <span className="sr-only">{playing ? pauseLabel : playLabel}</span>
      </button>
    </div>
  );
}
