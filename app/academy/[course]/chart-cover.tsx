import styles from "./overview.module.css";

const prices = [
  302, 282, 311, 266, 285, 248, 184, 211, 175, 149, 194, 221, 209, 259, 241,
  206, 162, 184, 136, 80, 114, 140, 122, 156, 123, 87, 106,
];
export default function ChartCover({ swings }: { swings: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={styles.chart}
      viewBox="0 0 800 450"
      fill="none"
    >
      <defs>
        <pattern
          id="paperGrid"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 40V0H40" stroke="#ffd49e" strokeOpacity=".16" />
        </pattern>
        <linearGradient id="brass">
          <stop stopColor="#b68045" />
          <stop offset=".35" stopColor="#ffdf9a" />
          <stop offset="1" stopColor="#c79553" />
        </linearGradient>
        <linearGradient id="copper">
          <stop stopColor="#aa4840" />
          <stop offset="1" stopColor="#e0856c" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#paperGrid)" />
      <g opacity=".45">
        {prices.slice(1).map((v, i) => (
          <rect
            key={i}
            x={i * 32 + 4}
            y={388 - Math.abs(v - prices[i]) * 1.15}
            width="15"
            height={Math.abs(v - prices[i]) * 1.15}
            fill="#b7825a"
          />
        ))}
      </g>
      <path
        d="M-10 325C150 318 165 186 254 208S410 335 515 207 676 230 819 101"
        stroke="#fcce82"
        strokeOpacity=".48"
        strokeWidth="1.5"
      />
      {prices.slice(1).map((close, i) => {
        const open = prices[i],
          top = Math.min(open, close),
          bottom = Math.max(open, close);
        return (
          <g key={i} transform={`translate(${i * 32 + 12},0)`}>
            <path
              d={`M0 ${top - 10 - (i % 4) * 4}V${bottom + 9 + (i % 3) * 6}`}
              stroke={close < open ? "#e6bf78" : "#c26150"}
              strokeWidth="2"
            />
            <rect
              x="-8"
              y={top}
              width="16"
              height={bottom - top}
              rx="1.2"
              fill={close < open ? "url(#brass)" : "url(#copper)"}
            />
          </g>
        );
      })}
      {swings ? (
        <path
          d="M43 357 268 105 398 302 588 39 714 196 807 35"
          stroke="#ffe7be"
          strokeWidth="2.5"
          strokeDasharray="8 6"
        />
      ) : (
        <g stroke="#f9d497" strokeWidth="2.6" strokeLinecap="round">
          <path d="M563 59C603 28 639 110 606 144S546 118 558 78Q564 56 586 54" />
          <path d="M442 57Q488 32 546 67L526 68M546 67l-10-16" />
        </g>
      )}
    </svg>
  );
}
