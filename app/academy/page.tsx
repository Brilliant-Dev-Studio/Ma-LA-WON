import Library from "./library";
import Link from "next/link";
export const metadata = { title: "Trading Academy | Ma La Won" };
export default function Page() {
  return (
    <main className="inside">
      <p className="hello">Trading Academy</p>
      <h1 className="display-title">
        Free <em>Courses</em>
      </h1>
      <p className="copy">
        Choose a course to begin. Lesson progress is saved in this browser.
      </p>
      <Library />
      <Link className="more" href="/practice">
        Try the practice chart →
      </Link>
    </main>
  );
}
