"use client";
import { useEffect, useRef } from "react";
import styles from "../portal.module.css";

export default function MarketDisplay() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current!;
    const desktop = matchMedia("(min-width: 761px)");
    let stop: (() => void) | undefined;
    let disposed = false;
    async function sync() {
      if (!desktop.matches) {
        stop?.();
        stop = undefined;
        return;
      }
      try {
        const { startScene } = await import("./market-scene");
        if (!disposed && desktop.matches && !stop) {
          stop = startScene(element);
          element.hidden = false;
        }
      } catch {
        element.hidden = true;
      }
    }
    sync();
    desktop.addEventListener("change", sync);
    return () => {
      disposed = true;
      desktop.removeEventListener("change", sync);
      stop?.();
    };
  }, []);
  return (
    <div className={styles.market} aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
