"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import type { courses } from "../../course-data";
import { useProgress } from "../../progress";
import styles from "./overview.module.css";

export default function Overview({
  course,
}: {
  course: (typeof courses)[number];
}) {
  const done = useProgress()[course.id] ?? 0;
  const total = course.lessons.length;
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  const words = course.title.split(" ");
  const last = words.pop();
  async function play() {
    const player = video.current!;
    setError(false);
    setStarted(true);
    try {
      if (player.error) player.load();
      await player.play();
      player.focus({ preventScroll: true });
    } catch {
      setStarted(false);
      setError(true);
    }
  }
  return (
    <main className={"inside " + styles.page}>
      <Link className="hello" href="/academy">
        ← Trading Academy
      </Link>
      <div className={styles.hero}>
        <div>
          <p className="hello">
            {course.level} · Free · {total} lessons
          </p>
          <h1 className="display-title">
            {words.join(" ")} <em>{last}</em>
          </h1>
          <p className="copy">{course.goal}</p>
          <p className={styles.byline}>With Ma La Won</p>
          <Link
            href={"/academy/" + course.id + "/learn"}
            className={styles.begin}
          >
            {done === total
              ? "Review course"
              : done
                ? "Resume lesson " + (done + 1)
                : "Start learning for free"}{" "}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className={styles.player}>
          <video
            ref={video}
            preload="none"
            controls={started}
            playsInline
            aria-label={
              course.title + " course trailer, silent animated example"
            }
            src={"/trailers/" + course.id + ".mp4"}
            onError={() => {
              setStarted(false);
              setError(true);
            }}
            onEnded={() => setStarted(false)}
          />
          {!started && (
            <button
              type="button"
              onClick={play}
              className={styles.poster}
              data-course={course.id}
            >
              <svg
                width="68"
                height="68"
                viewBox="0 0 68 68"
                aria-hidden="true"
              >
                <circle cx="34" cy="34" r="33" fill="currentColor" />
                <path d="M28 23L46 34L28 45Z" fill="var(--ink)" />
              </svg>
              <span>
                {error ? "Trailer unavailable · Retry" : "Watch course trailer"}
              </span>
              <small>00:16</small>
            </button>
          )}
        </div>
      </div>
      <section className={styles.syllabus} aria-labelledby="outline">
        <div>
          <p className="hello">
            {done} of {total} lessons completed
          </p>
          <h2 id="outline" className="display-title">
            Course <em>outline</em>
          </h2>
          <p className="copy">
            Each lesson includes a short reading and a chart exercise.
          </p>
        </div>
        <ol>
          {course.lessons.map(([name, , exercise], i) => (
            <li key={name}>
              <details>
                <summary>
                  <span className={styles.number}>
                    {done > i ? (
                      <span aria-label="Completed">✓</span>
                    ) : (
                      "0" + (i + 1)
                    )}
                  </span>
                  {name}
                </summary>
                <p className="copy">{exercise}</p>
              </details>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
