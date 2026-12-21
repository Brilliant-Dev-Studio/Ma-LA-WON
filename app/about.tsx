"use client";
import Link from "next/link";
import JournalBook from "./journal-book";
import { useReveal } from "./use-reveal";
import styles from "./about.module.css";
import editorial from "./editorial.module.css";

export default function About() {
  const section = useReveal<HTMLElement>();
  return (
    <section
      ref={section}
      id="about"
      className={`${styles.about} ${editorial.motion}`}
      aria-labelledby="about-title"
    >
      <h2 id="about-title" className="hello">
        About Me
      </h2>
      <p className={`display-title ${styles.statement}`}>
        <span>I teach from</span> <em>my own trades.</em>
      </p>
      <JournalBook />
      <div className={styles.detail}>
        <p>
          When I look back at a trade, I cover the last few candles. It helps me
          remember what I could actually see when I made the decision. That’s
          how I start my lessons, too.
        </p>
        <Link className={editorial.link} href="/about">
          More about me <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
