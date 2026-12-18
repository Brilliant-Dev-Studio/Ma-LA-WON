import JournalBook from "./journal-book";
import { useParallax } from "./use-parallax";
import { useReveal } from "./use-reveal";
import styles from "./about.module.css";
import editorial from "./editorial.module.css";

export default function About() {
  const section = useReveal<HTMLElement>();
  useParallax(section);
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
        <a className={editorial.link} href="#academy">
          Try it with me <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
