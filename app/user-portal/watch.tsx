"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { breakdowns } from "./breakdowns";
import { courses } from "../course-data";
import { recordLesson } from "../actions";
import { useAccount } from "../account-context";
import styles from "./watch.module.css";

const Trailer = dynamic(() => import("../academy/[course]/trailer"), {
  ssr: false,
  loading: () => <span role="status">Loading trailer…</span>,
});

export default function Watch({ courseId }: { courseId: string }) {
  const list = breakdowns.some((v) => v.id === courseId) ? breakdowns : courses;
  const index = list.findIndex((c) => c.id === courseId);
  const course = list[index];
  const others = [...list.slice(index + 1), ...list.slice(0, index)];
  const clip = "steps" in course ? course : null;
  const [error, setError] = useState(false);
  const [ended, setEnded] = useState(false);
  const [attempt, setAttempt] = useState(0);
  return (
    <main className={styles.watch}>
      <Link className={styles.back} href="/user-portal">
        ← Inner Circle
      </Link>
      <div className={styles.layout}>
        <section className={styles.primary}>
          <div className={styles.screen}>
            {error ? (
              <div role="alert">
                Video unavailable.{" "}
                <button
                  onClick={() => {
                    setError(false);
                    setAttempt(attempt + 1);
                  }}
                >
                  Try again
                </button>
              </div>
            ) : (
              <Trailer
                nativeControls
                src={clip ? "/breakdowns/" + clip.id + ".mp4" : undefined}
                key={attempt}
                id={course.id}
                title={course.title}
                onEnded={() => setEnded(true)}
                onError={() => setError(true)}
              />
            )}
          </div>
          <div className={styles.heading}>
            <div>
              <small>
                {"steps" in course
                  ? "Market Breakdown · Simulated chart"
                  : "Course trailer · " + course.level}
              </small>
              <h1>{course.title}</h1>
            </div>
            {ended && others.length > 0 && (
              <Link
                className={styles.next}
                href={"/user-portal/watch/" + others[0].id}
              >
                Next video →
              </Link>
            )}
          </div>
          {"steps" in course ? (
            <section className={styles.lessons}>
              <h2>Chart walkthrough</h2>
              {course.steps.map((text, i) => (
                <div className={styles.item} key={text}>
                  <p className={styles.lesson}>
                    <span>0:{String(i * 8).padStart(2, "0")}</span>
                    {text}
                  </p>
                </div>
              ))}
              <small>Practice</small>
              <p>{course.prompt}</p>
            </section>
          ) : (
            <Lessons course={course} />
          )}
        </section>
        <aside className={styles.queue} aria-label="More videos">
          <h2>Up next</h2>
          {others.map((c) => (
            <Link key={c.id} href={"/user-portal/watch/" + c.id}>
              <span className={styles.thumb}>
                <span
                  style={
                    "position" in c
                      ? { backgroundPosition: c.position }
                      : {
                          backgroundImage: "url(/breakdowns/" + c.id + ".webp)",
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          aspectRatio: "16/9",
                        }
                  }
                />
                <b>{"duration" in c ? c.duration : "0:16"}</b>
              </span>
              <span>
                <strong>{c.title}</strong>
                <span>
                  {"level" in c
                    ? c.level + " · " + c.lessons.length + " lessons"
                    : c.tag + " · Simulated"}
                </span>
              </span>
            </Link>
          ))}
        </aside>
      </div>
    </main>
  );
}

function Lessons({ course }: { course: (typeof courses)[number] }) {
  const user = useAccount()!;
  const total = course.lessons.length;
  const done = user.progress[course.id] ?? 0;
  const [step, setStep] = useState(done < total ? done : 0);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const lesson = course.lessons[step];
  async function finish() {
    setSaving(true);
    setFailed(false);
    try {
      if (!(await recordLesson(user.id, course.id, step + 1))) {
        setFailed(true);
        return;
      }
      setStep(step + 1);
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }
  return (
    <>
      {" "}
      <div className={styles.author}>
        <Image src="/ma-la-won.webp" width={44} height={44} alt="" />
        <div>
          <strong>Ma La Won</strong>
          <p>{course.goal}</p>
        </div>
      </div>
      <section className={styles.lessons}>
        <div className={styles.heading}>
          <h2>Course lessons</h2>
          <span>
            {done} of {total} completed
          </span>
        </div>
        {course.lessons.map(([name, reading, practice], i) => (
          <div key={name} className={styles.item}>
            <button
              className={styles.lesson}
              aria-expanded={step === i}
              disabled={saving}
              onClick={() => {
                setFailed(false);
                setStep(step === i ? -1 : i);
              }}
            >
              <span>{done > i ? "✓" : String(i + 1).padStart(2, "0")}</span>
              {name}
              <span>{step === i ? "−" : "+"}</span>
            </button>
            {step === i && (
              <div className={styles.reading}>
                <p>{reading}</p>
                <small>Practice</small>
                <p>{practice}</p>
                {failed && (
                  <p role="alert">Could not save progress. Please try again.</p>
                )}
                {i === done && (
                  <button
                    className={styles.next}
                    disabled={saving}
                    onClick={finish}
                  >
                    {saving
                      ? "Saving…"
                      : i + 1 === total
                        ? "Finish course ✓"
                        : "Complete & continue →"}
                  </button>
                )}
                {i > done && (
                  <button className={styles.next} onClick={() => setStep(done)}>
                    Return to lesson {done + 1} →
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
        {!lesson && step === total && <p role="status">Course complete ✓</p>}
      </section>
    </>
  );
}
