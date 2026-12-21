import Link from "next/link";
import JournalBook from "../journal-book";
export const metadata = { title: "About Me | Ma La Won" };
export default function Page() {
  return (
    <main className="inside spread">
      <div>
        <p className="hello">Trader · Educator · Entrepreneur</p>
        <h1 className="display-title">
          Hi, I’m <em>Ma La Won.</em>
        </h1>
        <p className="copy">
          I teach trading by walking through decisions I’ve made. I start with a
          chart, hide the ending, and go back to the moment I had to decide.
        </p>
        <p className="copy">
          In my journal, I keep two questions separate. What did I know at the
          time? What did I learn later? You can try the same exercise with me,
          one candle at a time.
        </p>
        <div className="links">
          <Link href="/practice">Try it with me →</Link>
          <Link href="/academy">Free courses ↗</Link>
        </div>
      </div>
      <div>
        <JournalBook />
      </div>
    </main>
  );
}
