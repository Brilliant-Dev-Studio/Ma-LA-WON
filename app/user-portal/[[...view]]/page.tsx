import { breakdowns } from "../breakdowns";
import Watch from "../watch";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { viewer } from "../../account";
import { updateName } from "../../actions";
import { courses } from "../../course-data";
import Catalog from "../catalog";
import PortalHeader from "../portal-header";
import styles from "../../portal.module.css";

export const metadata = {
  title: "Inner Circle | Ma La Won",
  robots: { index: false },
};
const tabs = [
  ["", "Home"],
  ["library", "Library"],
  ["progress", "My Progress"],
  ["settings", "Settings"],
];
export default async function Portal({
  params,
}: {
  params: Promise<{ view?: string[] }>;
}) {
  const user = await viewer();
  if (!user) redirect("/login");
  const tab = (await params).view?.join("/") ?? "";
  const course = [...courses, ...breakdowns].find(
    (c) => tab === "watch/" + c.id,
  );
  if (course) {
    return (
      <>
        <PortalHeader name={user.name} tab="watch" />
        <Watch key={course.id} courseId={course.id} />
      </>
    );
  }
  if (!tabs.some(([id]) => tab === id)) notFound();
  const { progress } = user;
  const total = courses.reduce((n, c) => n + c.lessons.length, 0);
  const done = Object.values(progress).reduce((a, b) => a + b, 0);
  return (
    <>
      <PortalHeader name={user.name} tab={tab} />
      {!tab || tab === "library" ? (
        <Catalog library={tab === "library"} progress={progress} />
      ) : (
        <main className={`inside ${styles.portal}`}>
          <Link className="hello" href="/user-portal">
            ← Inner Circle
          </Link>
          <h1 className="display-title">
            {tabs.find(([id]) => id === tab)?.[1]}
          </h1>
          {tab === "progress" && (
            <section>
              <p className="hello">
                {done} of {total} lessons completed
              </p>
              {courses.map((c) => {
                const n = progress[c.id] ?? 0;
                return (
                  <Link
                    key={c.id}
                    className={styles.row}
                    href={"/user-portal/watch/" + c.id}
                  >
                    <span>{c.title}</span>
                    <small>
                      {n} / {c.lessons.length}
                    </small>
                    <span>
                      {n === c.lessons.length
                        ? "Review"
                        : n
                          ? "Resume"
                          : "Start"}{" "}
                      →
                    </span>
                  </Link>
                );
              })}
            </section>
          )}
          {tab === "settings" && (
            <form action={updateName} className={styles.form}>
              <p>{user.email}</p>
              <label>
                Display name
                <input
                  name="name"
                  defaultValue={user.name}
                  required
                  maxLength={60}
                  pattern=".*\S.*"
                />
              </label>
              <button className={styles.submit}>Save changes →</button>
            </form>
          )}
        </main>
      )}{" "}
    </>
  );
}
