"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./about.module.css";

export default function JournalBook() {
  const clip = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<"play" | "pause" | "replay">("play");
  const pausedByUser = useRef(false);

  useEffect(() => {
    const video = clip.current;
    if (!video || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause();
        } else if (
          entry.intersectionRatio >= 0.4 &&
          !motion.matches &&
          !pausedByUser.current &&
          !video.ended
        ) {
          video.play().catch(() => {
            /* Manual playback remains available. */
          });
        }
      },
      { threshold: [0, 0.4] },
    );
    const onMotionChange = () => {
      if (motion.matches) video.pause();
    };
    motion.addEventListener("change", onMotionChange);
    observer.observe(video);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotionChange);
      video.pause();
    };
  }, []);
  function toggle() {
    const video = clip.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (!video.paused) video.pause();
    else video.play().catch(() => setStatus("play"));
  }
  const label =
    status === "pause" ? "Pause" : status === "replay" ? "Replay" : "Play";
  return (
    <button
      type="button"
      className={styles.book}
      onClick={toggle}
      aria-label={`${label} trading journal animation`}
    >
      <video
        ref={clip}
        muted
        playsInline
        preload="none"
        poster="/journal-cover.webp"
        width={2048}
        height={1638}
        aria-hidden="true"
        onPlaying={() => setStatus("pause")}
        onPause={(e) => setStatus(e.currentTarget.ended ? "replay" : "play")}
        onEnded={() => setStatus("replay")}
      >
        <source
          media="(max-width: 760px)"
          src="/journal-mobile.mp4"
          type="video/mp4"
        />
        <source src="/journal.mp4" type="video/mp4" />
      </video>
      <span aria-hidden="true">
        {label} {status === "pause" ? "Ⅱ" : status === "replay" ? "↻" : "▷"}
      </span>
    </button>
  );
}
