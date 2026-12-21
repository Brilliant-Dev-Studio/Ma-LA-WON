"use client";
import CourseArrow from "./course-arrow";
import CourseCover from "./course-cover";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useReveal } from "./use-reveal";
import styles from "./courses.module.css";

import { courses } from "./course-data";
import { useProgress } from "./progress";
export default function Courses() {
  const gallery = useReveal<HTMLElement>();
  const rail = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const progress = useProgress();
  useEffect(() => {
    const row = rail.current!;
    const measure = () =>
      setEdges({
        start: row.scrollLeft < 2,
        end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 2,
      });
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    row.addEventListener("scroll", measure);
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", measure);
    };
  }, []);
  function move(direction: number) {
    const row = rail.current!;
    const stride =
      row.children[1].getBoundingClientRect().left -
      row.children[0].getBoundingClientRect().left;
    row.scrollBy({ left: direction * stride });
  }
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
          <button
            aria-label="Previous courses"
            disabled={edges.start}
            onClick={() => move(-1)}
          >
            <CourseArrow direction="left" />
          </button>
          <button
            aria-label="Next courses"
            disabled={edges.end}
            onClick={() => move(1)}
          >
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
