import { useParallax } from "./use-parallax";
import { useReveal } from "./use-reveal";
import { useState } from "react";
import editorial from "./editorial.module.css";
import styles from "./academy.module.css";

// Illustrative candles, measured downwards in SVG coordinates.
const closes = [
  160, 139, 149, 119, 108, 121, 86, 66, 94, 108, 97, 124, 135, 111, 94, 102, 75,
  57, 85, 113, 156, 146, 172, 164, 142, 154,
];
const pauseAt = 17;

// Oblique projection keeps the price axis fixed while the depth axis moves.
const restingView = { dx: 4, dy: 3.5 };

function Journal() {
  const [{ dx, dy }, setView] = useState(restingView);
  const chart = useReveal<SVGSVGElement>();
  const [revealed, setRevealed] = useState(false);

  function resetView(event: React.PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
    setView(restingView);
  }

  return (
    <figure className={styles.chart}>
      <figcaption>
        Trading journal <span>Practice chart</span>
      </figcaption>
      <div
        className={styles.stage}
        onPointerMove={(event) => {
          if (
            event.pointerType !== "mouse" ||
            !window.matchMedia(
              "(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
            ).matches
          )
            return;
          const stage = event.currentTarget;
          const bounds = stage.getBoundingClientRect();
          const x = (2 * (event.clientX - bounds.left)) / bounds.width - 1;
          const y = (2 * (event.clientY - bounds.top)) / bounds.height - 1;
          stage.style.setProperty("--tilt-x", String(x));
          stage.style.setProperty("--tilt-y", String(y));
          setView({
            dx: restingView.dx + x * 0.6,
            dy: restingView.dy - y * 0.5,
          });
        }}
        onPointerLeave={resetView}
        onPointerCancel={resetView}
      >
        <svg
          ref={chart}
          viewBox="-19 -4 466 244"
          role="img"
          aria-label={
            revealed
              ? "After a second high, the price falls below the earlier low."
              : "The price has risen to a second high. The rest of the chart is hidden."
          }
        >
          <defs>
            <linearGradient id="journal-up" x2="0.25" y2="1">
              <stop stopColor="#c3efdc" />
              <stop offset="1" stopColor="#559f8a" />
            </linearGradient>
            <linearGradient id="journal-down" x2="0.25" y2="1">
              <stop stopColor="#ffa593" />
              <stop offset="1" stopColor="#bc4e46" />
            </linearGradient>
            <linearGradient id="journal-floor" x2="0" y2="1">
              <stop stopColor="#a17453" stopOpacity=".17" />
              <stop offset="1" stopColor="#a17453" stopOpacity="0" />
            </linearGradient>
            <pattern
              id="journal-grid"
              width="16"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              <path d="M16 0H0V16" fill="none" stroke="#b19974" opacity=".2" />
            </pattern>
          </defs>
          <g transform={`translate(${dx * 3},${-dy * 3})`}>
            <rect width="428" height="220" fill="url(#journal-grid)" />
          </g>
          <g transform={`matrix(1 0 ${-dx} ${dy} ${dx * 3} ${220 - dy * 3})`}>
            <rect width="428" height="6" fill="url(#journal-floor)" />
            <path
              d="M0 0H428 M0 2H428 M0 4H428"
              stroke="#b19974"
              strokeOpacity=".28"
              strokeWidth=".6"
              vectorEffect="non-scaling-stroke"
            />
            {Array.from({ length: 27 }, (_, i) => (
              <path
                key={i}
                d={`M${16 * i} 0v6`}
                stroke="#b19974"
                strokeOpacity=".3"
                strokeWidth=".65"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
          <g className={styles.candles}>
            {closes.slice(1).map((end, i) => {
              if (!revealed && i >= pauseAt) return null;
              const start = closes[i];
              const y = Math.min(start, end);
              const up = end < start;
              const bottom = Math.max(start, end);
              const height = bottom - y;
              const high = y - 6 - ((i * 7) % 11);
              const low = bottom + 6 + ((i * 5) % 14);
              return (
                <g
                  key={i}
                  className={i >= pauseAt ? styles.ending : undefined}
                  style={
                    i >= pauseAt
                      ? { animationDelay: `${(i - pauseAt) * 110}ms` }
                      : undefined
                  }
                  transform={`translate(${20 + 16 * i}, 0)`}
                >
                  <rect
                    x={dx * 3 - 5}
                    y={y - dy * 3}
                    width="10"
                    height={height}
                    fill="#070302"
                    opacity=".45"
                  />
                  <ellipse
                    cx="0"
                    cy="220"
                    rx="7"
                    ry="1.7"
                    fill="#080301"
                    opacity=".58"
                  />
                  <path
                    d={`M0 ${high}V${low}`}
                    stroke={up ? "#a0d8c6" : "#ec8b7b"}
                    strokeWidth="1.5"
                  />
                  <path
                    d={`M5 ${y}l${dx} ${-dy}v${height}l${-dx} ${dy}Z`}
                    fill={up ? "#346e61" : "#802f2d"}
                  />
                  <path
                    d={`M-5 ${y}l${dx} ${-dy}h10l${-dx} ${dy}Z`}
                    fill={up ? "#def9ed" : "#ffc0a9"}
                  />
                  <rect
                    x="-5"
                    y={y}
                    width="10"
                    height={height}
                    fill={up ? "url(#journal-up)" : "url(#journal-down)"}
                  />
                  <path
                    d={`M-5 ${bottom}V${y}h10`}
                    stroke="white"
                    strokeOpacity=".38"
                    strokeWidth=".5"
                    fill="none"
                  />
                </g>
              );
            })}
          </g>
          <g
            className={styles.mark}
            fill="none"
            stroke="#d5b57e"
            strokeLinecap="round"
          >
            <path
              pathLength="1"
              d="M298 55C288 22 249 43 255 70S306 82 296 52C288 29 257 34 252 61"
              strokeWidth="2"
            />
            <path
              pathLength="1"
              d="M210 23Q242 15 259 34L246 32M259 34L253 22"
              strokeWidth="1.8"
            />
          </g>
          <text x="113" y="30" fill="#d5b57e" fontSize="20" fontStyle="italic">
            Pause here
          </text>
          {!revealed && (
            <text
              x="350"
              y="137"
              fill="#9d8062"
              fontSize="52"
              fontStyle="italic"
            >
              ?
            </text>
          )}
        </svg>
      </div>
      <label className={styles.notes}>
        Your notes
        <textarea
          id="practice"
          rows={2}
          placeholder="At the circle, I notice…"
        />
      </label>
      <p aria-live="polite">
        {revealed
          ? "The price fell. Does that change how you remember the first half?"
          : "What would change your mind?"}
      </p>
      <button onClick={() => setRevealed(!revealed)}>
        {revealed ? "Hide the ending" : "See what happened"}{" "}
        <span aria-hidden="true">{revealed ? "↶" : "→"}</span>
      </button>
    </figure>
  );
}

export default function Academy() {
  const lesson = useReveal<HTMLDivElement>();
  useParallax(lesson);
  return (
    <section
      id="chart-practice"
      className={styles.academy}
      aria-labelledby="practice-title"
    >
      <div className={editorial.spread}>
        <div ref={lesson} className={`${editorial.copy} ${editorial.motion}`}>
          <h2 id="practice-title" className="hello">
            Interactive Practice
          </h2>
          <h3 className={`display-title ${editorial.title}`}>
            <span>Reading a chart</span> <em>in hindsight</em>
          </h3>
          <p>
            Look at the circled candle. What do you think happens next? Write
            down one reason for your answer.
          </p>
          <p>
            Then reveal the rest of the chart. Would you describe that same
            candle differently now?
          </p>
          <a className={editorial.link} href="#practice">
            Write a practice note <span aria-hidden="true">↓</span>
          </a>
        </div>
        <Journal />
      </div>
    </section>
  );
}
