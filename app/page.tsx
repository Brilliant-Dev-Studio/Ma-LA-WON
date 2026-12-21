import HomeParallax from "./use-parallax";
import Roadmap from "./roadmap";
import About from "./about";
import Insights from "./insights";
import Academy from "./academy";
import Courses from "./courses";
import Hero from "./hero";
import Link from "next/link";

export default function Home() {
  return (
    <main className="landing">
      <HomeParallax />
      <Hero />
      <About />
      <Courses />
      <Roadmap />
      <Academy />
      <Insights />
      <section className="directory" aria-label="More from Ma La Won">
        <Link href="/tools" id="tools">
          <span className="hello">Before your next trade</span>
          <h2 className="display-title">
            Trading <em>Tools</em> <span aria-hidden="true">↗</span>
          </h2>
          <p>Review your checklist and keep a record of your decisions.</p>
        </Link>
        <Link href="/inner-circle" id="inner-circle">
          <span className="hello">A letter from Ma La Won</span>
          <h2 className="display-title">
            Inner <em>Circle</em> <span aria-hidden="true">↗</span>
          </h2>
          <p>Read a preview of my notes on trading and running a business.</p>
        </Link>
      </section>
    </main>
  );
}
