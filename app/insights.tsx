"use client";
import Link from "next/link";
import { useState } from "react";
import { useReveal } from "./use-reveal";
import editorial from "./editorial.module.css";
import styles from "./insights.module.css";

import { notes } from "./notes";
export default function Insights() {
  const [active, setActive] = useState(0);
  const heading = useReveal<HTMLDivElement>();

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
          {notes.map(({ topic, imageStyle }, index) => (
            <div
              key={topic}
              style={imageStyle}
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
      <Link className={styles.top} href="/insights">
        Read all market notes ↗
      </Link>
    </section>
  );
}
