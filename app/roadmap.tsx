"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { courses } from "./course-data";
import { useProgress } from "./progress";
import styles from "./roadmap.module.css";

export default function Roadmap() {
  const track = useRef<HTMLOListElement>(null);
  const progress = useProgress();
  const count = courses.reduce((n, c) => n + (progress[c.id] ?? 0), 0);
  const total = courses.reduce((n, c) => n + c.lessons.length, 0);
  const next =
    courses.find(
      (c) => progress[c.id] > 0 && progress[c.id] < c.lessons.length,
    ) ?? courses.find((c) => (progress[c.id] ?? 0) < c.lessons.length);
  useEffect(() => {
    const el = track.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let peak = 0,
      frame = 0;
    function draw() {
      frame = 0;
      const box = el.getBoundingClientRect();
      const distance = matchMedia("(max-width:900px)").matches
        ? box.height * 0.84
        : Math.min(box.height + 80, innerHeight * 0.72);
      peak = Math.max(
        peak,
        Math.min(1, (innerHeight * 0.91 - box.top) / distance),
      );
      el.style.setProperty("--draw", String(peak));
      if (peak >= 1) stop();
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function stop() {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }
    if (!motion.matches) return;
    draw();
    if (peak < 1) {
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
    }
    return stop;
  }, []);
  return (
    <section id="roadmap" className={styles.map} aria-labelledby="map-title">
      <div className={styles.head}>
        <div>
          <p className="hello">Your study path</p>
          <h2 className="display-title" id="map-title">
            Learning <em>Roadmap</em>
          </h2>
        </div>
        <div className={styles.summary}>
          <p>
            {count} of {total} lessons complete
          </p>
          <Link href={next ? "/academy/" + next.id + "/learn" : "/practice"}>
            {next
              ? (count ? "Continue with " : "Start with ") + next.title
              : "Try the practice chart"}{" "}
            →
          </Link>
        </div>
      </div>
      <ol ref={track} className={styles.track}>
        {courses.map((c, i) => {
          const done = progress[c.id] ?? 0;
          return (
            <li
              key={c.id}
              className={styles.stage}
              style={{ "--i": i } as React.CSSProperties}
            >
              {i < courses.length - 1 && (
                <svg
                  className={styles.line}
                  viewBox="0 0 300 60"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {[false, true].map((lit) => (
                    <path
                      key={String(lit)}
                      pathLength="1"
                      d="M0 60 C55 60 72 17 125 28 S203 46 238 20 Q268 0 300 0"
                    />
                  ))}
                </svg>
              )}
              <Link href={"/academy/" + c.id} className={styles.step}>
                <span className={styles.point} aria-hidden="true">
                  {done === c.lessons.length ? "✓" : ""}
                </span>
                <span className={styles.label}>
                  0{i + 1}　/　
                  {done === c.lessons.length
                    ? "Completed"
                    : done
                      ? "In progress"
                      : c.level}
                </span>
                <h3>
                  {c.milestone} <span aria-hidden="true">↗</span>
                </h3>
                <p>{c.goal}</p>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
