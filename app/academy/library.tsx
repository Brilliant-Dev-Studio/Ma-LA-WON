"use client";
import { useState } from "react";
import { useProgress } from "../progress";
import { courses } from "../course-data";
import CourseCover from "../course-cover";
import styles from "../courses.module.css";

const levels = ["All", ...new Set(courses.map((c) => c.level))];
export default function Library() {
  const progress = useProgress();
  const [level, setLevel] = useState("All");
  return (
    <>
      <div
        role="group"
        aria-label="Filter courses by level"
        className={styles.filters}
      >
        {levels.map((l) => (
          <button
            key={l}
            aria-pressed={l === level}
            onClick={() => setLevel(l)}
          >
            {l}
          </button>
        ))}
      </div>
      <div className={styles.catalog}>
        {courses.map((item, index) =>
          level === "All" || level === item.level ? (
            <CourseCover
              key={item.id}
              item={item}
              index={index}
              done={progress[item.id] ?? 0}
              expanded
            />
          ) : null,
        )}
      </div>
    </>
  );
}
