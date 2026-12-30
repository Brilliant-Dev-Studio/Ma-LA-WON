"use client";
import { useEffect, useState } from "react";
import styles from "./local.module.css";

const sessions = [
  { city: "Sydney", zone: "Australia/Sydney", open: 8 },
  { city: "Tokyo", zone: "Asia/Tokyo", open: 9 },
  { city: "London", zone: "Europe/London", open: 8 },
  { city: "New York", zone: "America/New_York", open: 8 },
];
const hour = 3600000;

// Check each UTC hour in the session's own time zone, including DST weekends.
function sessionWindow(now: number, zone: string, open: number) {
  const local = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    weekday: "short",
    hour: "2-digit",
    hourCycle: "h23",
  });
  const currentHour = Math.floor(now / hour) * hour;
  for (let i = -8; i <= 96; i++) {
    const start = currentHour + i * hour;
    const parts = local.formatToParts(start);
    const day = parts.find((p) => p.type === "weekday")?.value;
    if (
      day !== "Sat" &&
      day !== "Sun" &&
      Number(parts.find((p) => p.type === "hour")?.value) === open
    ) {
      return { start, end: start + 9 * hour };
    }
  }
}

export default function SessionHours() {
  const [now, setNow] = useState(Date.now);
  const [zone, setZone] = useState("Asia/Yangon");
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(timer);
  }, []);
  const format = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const zones = new Set([
    "Asia/Yangon",
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    "UTC",
    ...sessions.map((s) => s.zone),
  ]);
  return (
    <div className={styles.wrap}>
      <div className={styles.head}>
        <div>
          <p className="hello">Forex sessions</p>
          <h2>{format.format(now)}</h2>
        </div>
        <label>
          Time zone
          <select value={zone} onChange={(e) => setZone(e.target.value)}>
            {[...zones].map((z) => (
              <option key={z} value={z}>
                {z.replaceAll("_", " ")}
              </option>
            ))}
          </select>
        </label>
      </div>
      {sessions.map(({ city, zone: market, open }) => {
        const window = sessionWindow(now, market, open);
        if (!window) return null;
        const active = now >= window.start;
        const left = Math.ceil(
          ((active ? window.end : window.start) - now) / 60000,
        );
        return (
          <div key={city} className={styles.session}>
            <h3>{city}</h3>
            <span className={active ? styles.active : undefined}>
              {active ? "In session" : "Closed"}
            </span>
            <span>
              {format.format(window.start)} – {format.format(window.end)}
            </span>
            <span>
              {active ? "Ends" : "Starts"} in {Math.floor(left / 60)}h{" "}
              {left % 60}m
            </span>
          </div>
        );
      })}
      <p className={styles.note}>
        Approximate weekday sessions, adjusted for daylight saving. Holidays and
        broker-specific trading hours are excluded.
      </p>
    </div>
  );
}
