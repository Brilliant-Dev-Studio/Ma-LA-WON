"use client";
import { useState, useRef } from "react";
import { useAccount } from "../../account-context";
import { recordLesson } from "../../actions";
import Link from "next/link";
import type { courses } from "../../course-data";
import { useProgress, complete } from "../../progress";
export default function Reader({
  course,
}: {
  course: (typeof courses)[number];
}) {
  const user = useAccount();
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const done = useProgress()[course.id] ?? 0;
  const [current, setCurrent] = useState<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const total = course.lessons.length;
  const step = current ?? (done < total ? done : 0);
  const lesson = course.lessons[step];
  function go(index: number) {
    setCurrent(index);
    heading.current?.focus();
    heading.current?.scrollIntoView({ block: "center" });
  }
  return (
    <main className="inside spread">
      <div>
        <Link className="hello" href={"/academy/" + course.id}>
          ← Course details
        </Link>
        <h1 className="display-title">{course.title}</h1>
        <ol className="steps">
          {course.lessons.map(([name], i) => (
            <li key={name}>
              <button
                aria-current={step === i ? "step" : undefined}
                onClick={() => go(i)}
              >
                {done > i ? "✓" : i + 1}　{name}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <article aria-live="polite">
        <p className="hello">
          {lesson ? "Lesson " + (step + 1) + " of " + total : "Course complete"}
        </p>
        <h2 className="display-title" tabIndex={-1} ref={heading}>
          {lesson?.[0] ?? "Ready to practise?"}
        </h2>
        {lesson ? (
          <>
            <p className="copy">{lesson[1]}</p>
            <p className="exercise">{lesson[2]}</p>
            {failed && (
              <p role="alert">
                Progress could not be saved. Log in again or retry.
              </p>
            )}
            <div className="links">
              {step > 0 && (
                <button onClick={() => go(step - 1)}>← Previous</button>
              )}
              <button
                disabled={saving}
                onClick={async () => {
                  if (user) {
                    setSaving(true);
                    setFailed(false);
                    try {
                      if (!(await recordLesson(user.id, course.id, step + 1))) {
                        setFailed(true);
                        return;
                      }
                    } catch {
                      setFailed(true);
                      return;
                    } finally {
                      setSaving(false);
                    }
                  } else complete(course.id, step + 1);
                  go(step + 1);
                }}
              >
                {step + 1 === total ? "Finish course" : "Complete & continue"} →
              </button>
            </div>
          </>
        ) : (
          <div className="links">
            <Link href="/practice">Open practice chart →</Link>
            <Link href="/academy">All courses ↗</Link>
          </div>
        )}
      </article>
    </main>
  );
}
