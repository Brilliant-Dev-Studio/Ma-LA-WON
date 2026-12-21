import Link from "next/link";
import CourseArrow from "./course-arrow";
import type { courses } from "./course-data";
import styles from "./courses.module.css";

type Props = {
  item: (typeof courses)[number];
  index: number;
  done: number;
  expanded?: boolean;
};
export default function CourseCover({ item, index, done, expanded }: Props) {
  return (
    <Link
      className={styles.cover}
      href={"/academy/" + item.id}
      data-expanded={expanded}
    >
      <span
        aria-hidden="true"
        className={styles.photo}
        style={{ backgroundPosition: item.position }}
      />
      <span className={styles.index}>0{index + 1}</span>
      <span className={styles.meta}>
        {item.level} · {done ? done + "/" : ""}
        {item.lessons.length} lessons{done ? " completed" : ""}
      </span>
      <span className={styles.title}>{item.title}</span>
      <span className={styles.preview}>
        <span>
          {item.lessons.map(([title], i) => (
            <span key={title}>
              <b>{i < done ? "✓" : "0" + (i + 1)}</b>
              {title}
            </span>
          ))}
        </span>
      </span>
      <span className={styles.meter} aria-hidden="true">
        {item.lessons.map(([name], i) => (
          <i key={name} data-done={i < done} />
        ))}
      </span>
      <span className={styles.action}>
        Course details & trailer
        <span>
          <CourseArrow direction="diagonal" />
        </span>
      </span>
    </Link>
  );
}
