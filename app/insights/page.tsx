import Link from "next/link";
import { notes } from "../notes";
export const metadata = { title: "Market Insights | Ma La Won" };
export default function Page() {
  return (
    <main className="inside">
      <p className="hello">From my desk · Chart exercises</p>
      <h1 className="display-title">
        Market <em>Insights</em>
      </h1>
      <div className="entries">
        {notes.map(({ topic, text, imageStyle }, i) => (
          <article key={topic}>
            <div className="crop" style={imageStyle} />
            <div>
              <p className="hello">Study 0{i + 1}</p>
              <h2>{topic}</h2>
              <p className="copy">{text}</p>
              <Link
                className="more"
                href={["/academy/patterns", "/academy/review", "/tools"][i]}
              >
                {
                  [
                    "Study market structure",
                    "Start a weekly review",
                    "Record your observations",
                  ][i]
                }{" "}
                →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
