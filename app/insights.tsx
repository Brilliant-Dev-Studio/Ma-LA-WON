import { useState } from "react";
import { useReveal } from "./use-reveal";
import { useParallax } from "./use-parallax";
import editorial from "./editorial.module.css";
import styles from "./insights.module.css";

const notes = [
  {
    topic: "Gold Analysis",
    position: "100% 0%",
    text: "Gold briefly trades above yesterday’s high, then closes below it. Cover the next candle. What would you write in your journal about the buyers who arrived at that high?",
  },
  {
    topic: "Weekly Outlook",
    position: "50% 100%",
    text: "Mark last week’s high and low. Sketch two possible openings for Monday, one inside that range and one outside it. What would you look for by Friday to tell those stories apart?",
  },
  {
    topic: "Economic Events",
    position: "0% 100%",
    text: "Pick an inflation release on the calendar. Mark the announcement time on a chart, then compare the first five minutes with the end of the hour. Did the initial move last?",
  },
];

export default function Insights() {
  const [active, setActive] = useState(0);
  const heading = useReveal<HTMLDivElement>();
  useParallax(heading);

  return (
    <section
      id="insights"
      className={styles.section}
      aria-labelledby="insights-title"
    >
      <div className={styles.layout}>
        <div ref={heading} className={`${editorial.motion} ${styles.heading}`}>
          <p className="hello">From my desk</p>
          <h2 id="insights-title" className="display-title">
            Market <em>Insights</em>
          </h2>
        </div>
        <div className={styles.photo} aria-hidden="true">
          {notes.map(({ topic, position }, index) => (
            <div
              key={topic}
              style={{ backgroundPosition: position }}
              data-active={active === index}
            />
          ))}
        </div>
        <div className={styles.notes}>
          {notes.map(({ topic, text }, index) => {
            const open = active === index;
            return (
              <article key={topic}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`note-${index}`}
                    aria-disabled={open}
                    onClick={() => setActive(index)}
                  >
                    <span aria-hidden="true">0{index + 1}</span>
                    {topic}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M4 12h16m-7-7 7 7-7 7" />
                    </svg>
                  </button>
                </h3>
                <p hidden={!open} id={`note-${index}`}>
                  {text}
                </p>
              </article>
            );
          })}
        </div>
      </div>
      <a className={styles.top} href="#home">
        Back to top ↑
      </a>
    </section>
  );
}
