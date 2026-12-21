"use client";

import { useEffect } from "react";

// Measure stationary containers and translate only their children.
export default function HomeParallax() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".landing section, .siteFooter"),
    );
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function update() {
      frame = 0;
      const viewport = window.innerHeight;
      const depths = sections.map((section) => {
        const { top, height } = section.getBoundingClientRect();
        const progress = (2 * top + height - viewport) / (viewport + height);
        return Math.max(-1, Math.min(1, progress)).toFixed(4);
      });
      sections.forEach((section, i) => {
        if (section.style.getPropertyValue("--depth") !== depths[i]) {
          section.style.setProperty("--depth", depths[i]);
        }
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    function stop() {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      sections.forEach((section) => section.style.removeProperty("--depth"));
    }

    function sync() {
      if (reduced.matches) return stop();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      sections.forEach((section) => observer.observe(section));
      schedule();
    }

    sync();
    reduced.addEventListener("change", sync);
    return () => {
      stop();
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return null;
}
