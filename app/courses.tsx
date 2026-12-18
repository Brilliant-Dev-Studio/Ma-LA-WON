import { useEffect, useRef, useState } from "react";
import { useReveal } from "./use-reveal";
import { useParallax } from "./use-parallax";
import styles from "./courses.module.css";

const courses = [
  {
    id: "candles",
    title: "Reading Candlesticks",
    level: "Beginner",
    position: "0% 100%",
    lessons: [
      [
        "The body of a candle",
        "Each candle covers one period of time. Its body connects the opening price to the closing price. In the practice chart, green means the close was higher than the open. Red means it was lower.",
        "A candle opens at 100 and closes at 97. Sketch the body and mark which end represents the open.",
      ],
      [
        "What the wicks show",
        "The thin lines above and below the body reach the highest and lowest prices of that period. A candle alone cannot tell you which extreme came first.",
        "Add a high of 104 and a low of 95 to your sketch. Trace two possible paths between the same open and close.",
      ],
    ],
  },
  {
    id: "journal",
    title: "The Trading Journal",
    level: "Beginner",
    position: "100% 100%",
    lessons: [
      [
        "Before the outcome",
        "Cover the right side of a chart. Write one sentence about what you can see and a second sentence about what you expect. Keep the two separate so you can revisit your reasoning later.",
        "Compare “the last two highs are higher” with “the next high will be higher.” Which one can you verify now?",
      ],
      [
        "Reviewing a decision",
        "Reveal the rest of the chart. Read your original note before describing the outcome. Circle any details that seem obvious now but were missing from your note.",
        "Write a single question you wish you had asked before uncovering the chart.",
      ],
    ],
  },
  {
    id: "patterns",
    title: "Market Structure",
    level: "Intermediate",
    position: "0% 0%",
    lessons: [
      [
        "Finding turning points",
        "Choose a short stretch of a chart and mark the places where price changed direction. Compare peaks with earlier peaks and lows with earlier lows. Keep the time interval the same.",
        "Mark two peaks and the low between them. Which peak is higher?",
      ],
      [
        "Changing the time frame",
        "Several small swings can sit inside a single candle on a longer time frame. A description of a trend needs a time frame to give it context.",
        "Sketch a rising line with three small dips. Describe one dip, then describe the entire sketch.",
      ],
    ],
  },
  {
    id: "review",
    title: "A Weekly Review",
    level: "Intermediate",
    position: "50% 0%",
    lessons: [
      [
        "Building a weekly record",
        "Choose one chart and mark the start and end of the week. Record the highest and lowest points and where the final candle closed within that range.",
        "Describe the week in one sentence without predicting the next one.",
      ],
      [
        "Comparing your notes",
        "Read the observations you made during the week alongside your closing summary. Look for a moment when new information changed your view.",
        "Pick one observation to check again next week. Decide what evidence would change your mind.",
      ],
    ],
  },
];
const storageKey = "mlw-course-progress-v1";
type Progress = Record<string, number>;

export default function Courses() {
  const gallery = useReveal<HTMLElement>();
  useParallax(gallery);
  const rail = useRef<HTMLDivElement>(null);
  const reader = useRef<HTMLDialogElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState<Progress>({});
  const course = courses[selected];
  const [title, body, exercise] = course.lessons[step];

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
        const valid: Progress = {};
        for (const item of courses) {
          const value = saved?.[item.id];
          if (
            Number.isInteger(value) &&
            value > 0 &&
            value <= item.lessons.length
          )
            valid[item.id] = value;
        }
        setProgress(valid);
      } catch {
        /* Reading is available without browser storage. */
      }
    });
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
      cancelAnimationFrame(frame);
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
  function open(index: number) {
    const item = courses[index];
    const completed = progress[item.id] ?? 0;
    setSelected(index);
    setStep(completed === item.lessons.length ? 0 : completed);
    reader.current?.showModal();
    reader.current?.scrollTo(0, 0);
  }
  function next() {
    const updated = {
      ...progress,
      [course.id]: Math.max(progress[course.id] ?? 0, step + 1),
    };
    setProgress(updated);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch {
      /* Keep session progress in memory. */
    }
    if (step + 1 === course.lessons.length) reader.current?.close();
    else {
      setStep(step + 1);
      reader.current?.scrollTo(0, 0);
    }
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
            ←
          </button>
          <button
            aria-label="Next courses"
            disabled={edges.end}
            onClick={() => move(1)}
          >
            →
          </button>
        </div>
      </div>
      <div className={styles.rail} ref={rail}>
        {courses.map((item, i) => {
          const done = progress[item.id] ?? 0;
          return (
            <button
              key={item.id}
              className={styles.cover}
              aria-haspopup="dialog"
              onClick={() => open(i)}
            >
              <span
                aria-hidden="true"
                className={styles.photo}
                style={{ backgroundPosition: item.position }}
              />
              <span className={styles.index}>0{i + 1}</span>
              <span className={styles.meta}>
                {item.level} · {item.lessons.length} lessons
              </span>
              <span className={styles.title}>{item.title}</span>
              <span className={styles.action}>
                {done === item.lessons.length
                  ? "Review course"
                  : done
                    ? "Continue learning"
                    : "Start learning"}
                <span aria-hidden="true">↗</span>
              </span>
              {done > 0 && (
                <progress
                  value={done}
                  max={item.lessons.length}
                  aria-label="Lessons completed"
                />
              )}
            </button>
          );
        })}
      </div>
      <dialog
        ref={reader}
        className={styles.reader}
        aria-labelledby="lesson-title"
        onClick={(e) => {
          if (e.target === reader.current) reader.current.close();
        }}
      >
        <article>
          <button
            className="close"
            aria-label="Close lesson"
            onClick={() => reader.current?.close()}
          >
            ×
          </button>
          <div aria-live="polite">
            <div className="hello">
              {course.title} · {step + 1}/{course.lessons.length}
            </div>
            <h2 id="lesson-title">{title}</h2>
            <p>{body}</p>
            <p>
              <em>Try it</em> {exercise}
            </p>
          </div>
          <div className={styles.actions}>
            {step > 0 && (
              <button onClick={() => setStep(step - 1)}>← Back</button>
            )}
            <button onClick={next}>
              {step + 1 === course.lessons.length
                ? "Finish course"
                : "Next lesson"}{" "}
              →
            </button>
          </div>
        </article>
      </dialog>
    </section>
  );
}
