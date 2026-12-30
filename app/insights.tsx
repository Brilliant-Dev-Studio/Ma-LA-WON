"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useReveal } from "./use-reveal";
import editorial from "./editorial.module.css";
import styles from "./insights.module.css";

import { notes } from "./notes";
export default function Insights() {
  const [active, setActive] = useState(0);
  const heading = useReveal<HTMLDivElement>();

  const list = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [reading, setReading] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (paused || reading || focused) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;
    function sync() {
      window.clearInterval(timer);
      if (visible && !document.hidden && !motion.matches) {
        timer = window.setInterval(
          () => setActive((i) => (i + 1) % notes.length),
          10000,
        );
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        const next = entry.intersectionRatio >= 0.35;
        if (visible !== next) {
          visible = next;
          sync();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(list.current!);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused, reading, focused, active]);

  return (
    <section
      id="insights"
      className={styles.section}
      aria-labelledby="insights-title"
    >
      <div className={styles.layout}>
        <div ref={heading} className={`${editorial.motion} ${styles.heading}`}>
          <p className="hello">From my desk</p>
          <h2 id="insights-title" className="display-title">
            Market <em>Insights</em>
          </h2>
          <button
            type="button"
            className={styles.toggle}
            aria-label={
              paused ? "Resume market insights" : "Pause market insights"
            }
            onClick={() => setPaused(!paused)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d={
                  paused ? "M4 2L14 8L4 14Z" : "M4 2h2.5v12H4zM9.5 2H12v12H9.5z"
                }
              />
            </svg>
          </button>
        </div>
        <div className={styles.photo} aria-hidden="true">
          {notes.map(({ topic, imageStyle }, index) => (
            <div
              key={topic}
              style={imageStyle}
              data-active={active === index}
            />
          ))}
        </div>
        <div
          className={styles.notes}
          ref={list}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setReading(true);
          }}
          onPointerLeave={() => setReading(false)}
          onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
          onBlur={() => setFocused(false)}
        >
          {notes.map(({ topic, text }, index) => {
            const open = active === index;
            return (
              <article key={topic}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`note-${index}`}
                    aria-disabled={open}
                    onClick={() => setActive(index)}
                  >
                    <span aria-hidden="true">0{index + 1}</span>
                    {topic}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M4 12h16m-7-7 7 7-7 7" />
                    </svg>
                  </button>
                </h3>
                <div
                  className={styles.body}
                  aria-hidden={!open}
                  id={`note-${index}`}
                >
                  <div>
                    <p>{text}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <Link className={styles.top} href="/insights">
        Read all market notes ↗
      </Link>
    </section>
  );
}
