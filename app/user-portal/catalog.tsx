"use client";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { courses } from "../course-data";
import styles from "./dashboard.module.css";

const topics: Record<string, string> = {
  candles: "Candlesticks",
  journal: "Trading journal",
  patterns: "Market structure",
  review: "Weekly review",
};
const groups = [
  { label: "Level", items: [...new Set(courses.map((c) => c.level))] },
  { label: "Topics", items: Object.values(topics) },
  { label: "My progress", items: ["Not started", "In progress", "Completed"] },
];

export default function Catalog({
  library,
  progress,
}: {
  library: boolean;
  progress: Record<string, number>;
}) {
  const [filters, setFilters] = useState<string[]>([]);
  const [open, setOpen] = useState<boolean | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const status = (course: (typeof courses)[number]) =>
    !progress[course.id]
      ? "Not started"
      : progress[course.id] >= course.lessons.length
        ? "Completed"
        : "In progress";
  const shown = courses.filter((c) =>
    groups.every(({ items }) => {
      const selected = items.filter((i) => filters.includes(i));
      return (
        !selected.length ||
        selected.some((i) => [c.level, topics[c.id], status(c)].includes(i))
      );
    }),
  );
  const next =
    Object.keys(progress)
      .map((id) =>
        shown.find((c) => c.id === id && status(c) === "In progress"),
      )
      .find(Boolean) ??
    shown.find((c) => !progress[c.id]) ??
    shown[0];
  useEffect(() => {
    const row = rail.current!;
    function measure() {
      const start = row.scrollLeft <= 2;
      const end = row.scrollWidth - row.scrollLeft <= row.clientWidth + 2;
      setEdges((old) =>
        old.start === start && old.end === end ? old : { start, end },
      );
    }
    row.scrollLeft = 0;
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    row.addEventListener("scroll", measure);
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", measure);
    };
  }, [filters, library]);
  function move(step: number) {
    const row = rail.current!;
    if (row.children.length < 2) return;
    const stride =
      row.children[1].getBoundingClientRect().left -
      row.children[0].getBoundingClientRect().left;
    row.scrollBy({
      left: stride * step,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <main className={styles.shell} data-open={open ?? undefined}>
      <aside id="filters" className={styles.filters}>
        <div className={styles.sideTitle}>
          Choose what you learn
          <button
            aria-label="Close filters"
            onClick={() => {
              setOpen(false);
              toggle.current?.focus();
            }}
          >
            ×
          </button>
        </div>
        {groups.map(({ label, items }) => (
          <fieldset key={label}>
            <legend>{label}</legend>
            {items.map((item) => (
              <label key={item}>
                <input
                  type="checkbox"
                  checked={filters.includes(item)}
                  onChange={() =>
                    setFilters((old) =>
                      old.includes(item)
                        ? old.filter((i) => i !== item)
                        : [...old, item],
                    )
                  }
                />
                {item}
              </label>
            ))}
          </fieldset>
        ))}
      </aside>
      <div className={styles.content}>
        <div className={styles.tools}>
          <button
            ref={toggle}
            className={styles.toggle}
            aria-controls="filters"
            aria-expanded={open ?? undefined}
            onClick={() =>
              setOpen(
                (old) => !(old ?? matchMedia("(min-width: 851px)").matches),
              )
            }
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2 5h20M5 12h14m-10 7h6" />
            </svg>
            <span className={styles.hide}>Hide filters</span>
            <span className={styles.show}>Show filters</span>
          </button>
          <span aria-live="polite">
            {filters.length
              ? filters.length + " selected"
              : "No filters applied"}
          </span>
          {filters.length > 0 && (
            <button className={styles.clear} onClick={() => setFilters([])}>
              Clear all
            </button>
          )}
        </div>
        <div className={styles.intro}>
          <div>
            <h1>{library ? "Course library" : "What will you learn today?"}</h1>
            <p>
              {filters.length
                ? shown.length +
                  " matching " +
                  (shown.length === 1 ? "course" : "courses")
                : "Free courses in your Inner Circle"}
            </p>
          </div>
          {!library && !(edges.start && edges.end) && (
            <div className={styles.arrows}>
              {[-1, 1].map((dir) => (
                <button
                  key={dir}
                  aria-label={dir === 1 ? "Next courses" : "Previous courses"}
                  disabled={dir === 1 ? edges.end : edges.start}
                  onClick={() => move(dir)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={dir === 1 ? "m9 5 7 7-7 7" : "m15 5-7 7 7 7"} />
                  </svg>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className={library ? styles.grid : styles.rail} ref={rail}>
          {shown.map((c) => (
            <Link key={c.id} href={"/academy/" + c.id} className={styles.card}>
              <span
                aria-hidden="true"
                className={styles.image}
                style={{ backgroundPosition: c.position }}
              />
              <span className={styles.badge}>
                {progress[c.id] ? status(c) : "Free"}
              </span>
              <span className={styles.meta}>
                {c.level} · {c.lessons.length} lessons
              </span>
              <h2>{c.title}</h2>
            </Link>
          ))}
        </div>
        <div className={styles.bottom}>
          {next ? (
            <Link href={"/academy/" + next.id + "/learn"}>
              {status(next) === "Completed"
                ? "Review course"
                : progress[next.id]
                  ? "Continue learning"
                  : "Start first lesson"}{" "}
              → <span>{next.title}</span>
            </Link>
          ) : (
            <button onClick={() => setFilters([])}>
              Reset filters to see all courses →
            </button>
          )}
          <div>
            <Link href="/practice">Practice chart ↗</Link>
            <Link href="/tools#journal">Trading journal ↗</Link>
            <Link href="/inner-circle">Letters ↗</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
