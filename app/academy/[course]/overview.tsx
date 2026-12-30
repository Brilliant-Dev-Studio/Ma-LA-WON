"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import CourseArrow from "../../course-arrow";
import ChartCover from "./chart-cover";
import { courses } from "../../course-data";
import { useProgress } from "../../progress";
import styles from "./overview.module.css";

const Trailer = dynamic(() => import("./trailer"), {
  ssr: false,
  loading: () => <span role="status">Loading trailer…</span>,
});
export default function Overview({
  course,
}: {
  course: (typeof courses)[number];
}) {
  const index = courses.findIndex((item) => item.id === course.id);
  const before = courses.at(index - 1)!;
  const after = courses[(index + 1) % courses.length];
  const done = useProgress()[course.id] ?? 0;
  const total = course.lessons.length;

  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  const words = course.title.split(" ");
  const last = words.pop();
  return (
    <main className={"inside " + styles.page}>
      <nav className={styles.browse} aria-label="Browse courses">
        <Link href="/academy">
          <CourseArrow direction="left" /> Trading Academy
        </Link>
        <div>
          <span>
            Course {String(index + 1).padStart(2, "0")}{" "}
            <span>/ {String(courses.length).padStart(2, "0")}</span>
          </span>
          <Link
            href={"/academy/" + before.id}
            aria-label={"Previous course, " + before.title}
          >
            <CourseArrow direction="left" />
          </Link>
          <Link
            href={"/academy/" + after.id}
            aria-label={"Next course, " + after.title}
          >
            <CourseArrow direction="right" />
          </Link>
        </div>
      </nav>
      <div className={styles.hero}>
        <div>
          <p className="hello">
            {course.level}　·　{total} lessons　·　Free
          </p>
          <h1 className="display-title">
            {words.join(" ")} <em>{last}</em>
          </h1>
          <p className="copy">{course.goal}</p>
          <Link className={styles.byline} href="/about">
            <Image
              loading="eager"
              src="/ma-la-won.webp"
              alt=""
              width={44}
              height={44}
            />
            <span>
              Ma La Won<small>Trader &amp; educator</small>
            </span>
          </Link>
          <Link
            href={"/academy/" + course.id + "/learn"}
            className={styles.begin}
          >
            {done === total
              ? "Review course"
              : done
                ? "Resume lesson " + (done + 1)
                : "Start learning for free"}{" "}
            <span>
              <CourseArrow direction="right" />
            </span>
          </Link>
        </div>
        <div className={styles.player}>
          {started && (
            <Trailer
              title={course.title}
              id={course.id}
              onError={() => {
                setStarted(false);
                setError(true);
              }}
              onEnded={() => setStarted(false)}
            />
          )}
          {!started && (
            <button
              type="button"
              onClick={() => {
                setError(false);
                setStarted(true);
              }}
              className={styles.poster}
              data-course={course.id}
            >
              {(course.id === "candles" || course.id === "patterns") && (
                <ChartCover swings={course.id === "patterns"} />
              )}
              <span className={styles.play}>
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  aria-hidden="true"
                >
                  <path fill="currentColor" d="M6 3 21 12 6 21Z" />
                </svg>
              </span>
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
          <h2 id="outline" className="display-title">
            Course <em>outline</em>
          </h2>
          <p className={styles.progress}>
            {done} of {total} lessons completed{" "}
            <span>{Math.round((done / total) * 100)}%</span>
          </p>
        </div>
        <ol>
          {course.lessons.map(([name, , exercise], i) => (
            <li key={name}>
              <details open={i === done} name={course.id + "-outline"}>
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
                <p className={styles.exercise}>
                  <strong>Practice</strong> {exercise}
                </p>
              </details>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
