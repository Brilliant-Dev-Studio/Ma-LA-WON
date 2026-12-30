"use client";
import CourseArrow from "./course-arrow";
import CourseCover from "./course-cover";
import Link from "next/link";
import { useMarquee } from "./use-marquee";
import { useReveal } from "./use-reveal";
import styles from "./courses.module.css";

import { courses } from "./course-data";
import { useProgress } from "./progress";
export default function Courses() {
  const gallery = useReveal<HTMLElement>();
  const { rail, paused, toggle, move } = useMarquee();
  const progress = useProgress();
  return (
    <section
      id="academy"
      ref={gallery}
      className={styles.courses}
      aria-labelledby="academy-title"
    >
      <div className={styles.bar}>
        <div>
          <p className="hello">Trading Academy</p>
          <h2 className="display-title" id="academy-title">
            Free <em>Courses</em>
          </h2>
        </div>
        <div className={styles.arrows}>
          <button aria-label="Previous courses" onClick={() => move(-1)}>
            <CourseArrow direction="left" />
          </button>
          <button
            className={styles.toggle}
            aria-label={
              paused ? "Resume course scrolling" : "Pause course scrolling"
            }
            onClick={toggle}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              aria-hidden="true"
              fill="currentColor"
            >
              <path
                d={
                  paused ? "M4 2L14 8L4 14Z" : "M4 2h2.5v12H4zM9.5 2H12v12H9.5z"
                }
              />
            </svg>
          </button>
          <button aria-label="Next courses" onClick={() => move(1)}>
            <CourseArrow direction="right" />
          </button>
        </div>
      </div>
      <div className={styles.rail} ref={rail}>
        {courses.map((item, i) => (
          <CourseCover
            key={item.id}
            item={item}
            index={i}
            done={progress[item.id] ?? 0}
          />
        ))}
      </div>
      <Link className="more" href="/academy">
        Browse all courses ↗
      </Link>
    </section>
  );
}
