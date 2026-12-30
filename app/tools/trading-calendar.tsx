"use client";

import { useEffect, useRef, useState } from "react";

export default function TradingCalendar() {
  const host = useRef<HTMLDivElement>(null);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const parent = host.current!;
    const container = document.createElement("div");
    container.className = "tradingview-widget-container";
    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    const script = document.createElement("script");
    script.async = true;
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-events.js";
    script.text = JSON.stringify({
      colorTheme: "dark",
      isTransparent: true,
      width: "100%",
      height: 540,
      locale: "en",
      importanceFilter: "-1,0,1",
    });
    const timeout = window.setTimeout(() => setSlow(true), 15000);
    script.onerror = () => setSlow(true);
    container.addEventListener(
      "load",
      (event) => {
        if (event.target instanceof HTMLIFrameElement) {
          window.clearTimeout(timeout);
          setSlow(false);
        }
      },
      true,
    );
    container.append(widget, script);
    parent.append(container);
    return () => {
      window.clearTimeout(timeout);
      script.onerror = null;
      container.remove();
    };
  }, []);
  return (
    <>
      <div ref={host} />
      {slow && (
        <p role="status">
          The calendar is taking longer than expected. You can open it directly
          below.
        </p>
      )}
      <a
        href="https://www.tradingview.com/economic-calendar/"
        target="_blank"
        rel="noopener nofollow"
      >
        Economic calendar by TradingView ↗
      </a>
    </>
  );
}
