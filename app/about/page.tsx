import Image from "next/image";
import Link from "next/link";
import { courses } from "../course-data";
import JournalBook from "../journal-book";
import { Arrow } from "../navigation";
import JourneyStep from "./journey-step";
import styles from "./page.module.css";

export const metadata = {
  title: "About Me | Ma La Won",
  description:
    "Meet Ma La Won and see how her trading journal shapes the exercises she teaches in the Trading Academy.",
};

const journey = [
  [
    "Reading a chart",
    "My starting point is a single candle. Where did it open, how far did it travel, and where did it close?",
  ],
  [
    "Catching hindsight",
    "Once I know how a trade ended, it’s easy to remember feeling more certain than I was. That’s why I keep my original notes.",
  ],
  [
    "Teaching from my journal",
    "When I share a trade, I cover the last few candles. You get to make your own call before I show you mine.",
  ],
  [
    "Opening the Academy",
    "I’ve put those exercises into free lessons. You can start with one candle and work your way up to reviewing a whole week.",
  ],
];

const principles = [
  [
    "Discipline",
    "When I’m tempted to rush, I write down what I’m waiting to see.",
  ],
  [
    "Risk",
    "Before a trade, I ask what would change my mind and how much I’m willing to lose.",
  ],
  [
    "Consistency",
    "I give a winning trade the same review as a losing one. Would I make that choice again?",
  ],
];

export default function Page() {
  const lessons = courses.reduce(
    (sum, course) => sum + course.lessons.length,
    0,
  );
  return (
    <main className={`inside ${styles.story}`}>
      <section className={styles.intro}>
        <div>
          <p className="hello">Behind the trader</p>
          <h1 className="display-title">
            Hi, I’m <em>Ma La Won.</em>
          </h1>
          <p className={styles.roles}>Trader · Educator · Entrepreneur</p>
          <p className="copy">
            If you sat beside me at my desk, I’d show you my notebook first. The
            most interesting part of a trade is the moment I have to decide what
            to do next.
          </p>
          <p className="copy">
            That’s where my lessons begin. I’ll show you what I saw, what I
            missed, and why I made the call.
          </p>
          <div className="links">
            <a href="#journey">My journey ↓</a>
            <Link href="/practice">Try a practice chart ↗</Link>
          </div>
        </div>
        <figure className={styles.portrait}>
          <Image
            src="/ma-la-won-studio.webp"
            alt="Ma La Won writing at her desk beside a trading chart"
            width={1122}
            height={1402}
            sizes="(max-width:760px) 90vw, (max-width:1250px) 45vw, 560px"
            preload
          />
          <figcaption className="signature">Ma La Won</figcaption>
        </figure>
      </section>
      <section id="journey" className={styles.journey}>
        <div>
          <p className="hello">My journey</p>
          <h2 className="display-title">
            From my journal <em>to the classroom.</em>
          </h2>
          <JournalBook />
        </div>
        <ol>
          {journey.map(([title, text]) => (
            <JourneyStep key={title}>
              <h3>{title}</h3>
              <p className="copy">{text}</p>
            </JourneyStep>
          ))}
        </ol>
      </section>
      <section className={styles.philosophy}>
        <p className="hello">My trading philosophy</p>
        <h2 className="display-title">
          What guides <em>my decisions.</em>
        </h2>
        <div>
          {principles.map(([title, text], i) => (
            <div key={title}>
              <h3>
                <span>0{i + 1}</span>
                {title}
              </h3>
              <p className="copy">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className={styles.beyond}>
        <Image
          src="/weekly-outlook.webp"
          width={1536}
          height={1024}
          sizes="(max-width:760px) 53vw, 32vw"
          alt="Coffee and a pen beside a printed chart"
        />
        <div>
          <p className="hello">Away from the chart</p>
          <h2 className="display-title">
            Beyond <em>trading.</em>
          </h2>
          <p className="copy">
            Running a business gives me plenty of reasons to keep a journal,
            too. When I look back at a decision, I like to find the exact moment
            a conversation or a new piece of information changed my thinking.
          </p>
          <p className="copy">
            I share these reflections and questions you can try in your own
            notebook in my Inner Circle letters.
          </p>
          <Link className="more" href="/inner-circle">
            Read the first preview ↗
          </Link>
        </div>
        <Image
          src="/economic-events.webp"
          width={1254}
          height={1254}
          sizes="(max-width:760px) 35vw, 22vw"
          alt="A brass clock and laptop on a desk at dusk"
        />
      </section>
      <section className={styles.work}>
        <div>
          <p className="hello">My work</p>
          <h2 className="display-title">
            Inside the <em>Academy.</em>
          </h2>
        </div>
        <dl>
          {[
            [courses.length, "Free courses"],
            [lessons, "Lessons"],
            [lessons, "Practice prompts"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{String(value).padStart(2, "0")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className={styles.note}>
        <p className="hello">A personal note</p>
        <h2 className="display-title">
          For your <em>first page.</em>
        </h2>
        <p className="copy">
          If you’re staring at a blank notebook, borrow a question from mine.
          What can I see right now?
        </p>
        <p className="copy">
          Write one honest sentence. Leave a little space underneath it for what
          you’ll learn later. I’d love to work through that first chart with
          you.
        </p>
        <p className="signature">Ma La Won</p>
        <Link className="primary" href="/academy">
          <Arrow />
          Explore my free courses
        </Link>
      </section>
    </main>
  );
}
