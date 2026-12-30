"use client";

import { useState } from "react";
import AdvancedChart from "./TradingViewAdvancedChart";
import SymbolOverview from "./TradingViewSymbolOverview";
import MarketSummary from "./TradingViewMarketSummary";
import Calendar from "./DukascopyEconomicCalendar";
import MarketHours from "./DukascopyMarketHours";
import PipCalculator from "./DukascopyPipCalculator";
import PositionSize from "./DukascopyPositionSizeCalculator";
import styles from "./desk.module.css";

const tools = [
  {
    name: "Advanced chart",
    group: "Charts",
    content: <AdvancedChart className={styles.chart} />,
  },
  {
    name: "Symbol overview",
    group: "Charts",
    content: <SymbolOverview className={styles.chart} />,
  },
  {
    name: "Market summary",
    group: "Charts",
    content: <MarketSummary className={styles.summary} />,
  },
  {
    name: "Economic calendar",
    group: "Calendar & hours",
    content: (
      <Calendar
        height="560px"
        borderColor="#d5b57e"
        className={styles.calendar}
      />
    ),
  },
  { name: "Market hours", group: "Calendar & hours", content: <MarketHours /> },
  { name: "Pip calculator", group: "Calculators", content: <PipCalculator /> },
  {
    name: "Position size calculator",
    group: "Calculators",
    content: <PositionSize />,
  },
];

const groups = [...new Set(tools.map((tool) => tool.group))];

export default function MarketDesk() {
  const [tool, select] = useState(tools[0]);
  const [revision, reload] = useState(0);
  const options = tools.filter((item) => item.group === tool.group);
  return (
    <section className={styles.desk} aria-label="Market tools">
      <div className={styles.toolbar}>
        <div role="group" aria-label="Tool category" className={styles.groups}>
          {groups.map((group) => (
            <button
              key={group}
              aria-pressed={tool.group === group}
              onClick={() => {
                if (group !== tool.group)
                  select(tools.find((item) => item.group === group)!);
              }}
            >
              {group}
            </button>
          ))}
        </div>
        <label className={styles.choice}>
          <select
            aria-label="Choose a trading tool"
            value={tool.name}
            onChange={(e) => select(options[e.target.selectedIndex])}
          >
            {options.map((item) => (
              <option key={item.name}>{item.name}</option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="m3 6 5 5 5-5" />
          </svg>
        </label>
      </div>
      <div className={styles.stage} key={tool.name + revision}>
        {tool.group === "Charts" && (
          <span className={styles.loading}>Loading TradingView…</span>
        )}
        {tool.content}
      </div>
      <div className={styles.foot}>
        <p>For educational use. Market data may be delayed.</p>
        {tool.group === "Charts" && (
          <div className={styles.actions}>
            <a
              href={
                tool.name === "Advanced chart"
                  ? "https://www.tradingview.com/chart/?symbol=OANDA%3AXAUUSD"
                  : "https://www.tradingview.com/markets/"
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              TradingView ↗
            </a>
            <button onClick={() => reload((n) => n + 1)}>Reload ↻</button>
          </div>
        )}
      </div>
    </section>
  );
}
