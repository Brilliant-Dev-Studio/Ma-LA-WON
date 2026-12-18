import { useEffect, type RefObject } from "react";

export function useParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function update() {
      frame = 0;
      if (!node) return;
      const { top, height } = node.getBoundingClientRect();
      // Centered in the viewport is the original layout, with bounded travel.
      const progress =
        (2 * top + height - innerHeight) / (innerHeight + height);
      node.style.setProperty(
        "--depth",
        String(Math.max(-1, Math.min(1, progress))),
      );
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function stop() {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
      node?.style.removeProperty("--depth");
    }

    function sync() {
      if (reduced.matches) return stop();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      schedule();
    }

    sync();
    reduced.addEventListener("change", sync);
    return () => {
      stop();
      reduced.removeEventListener("change", sync);
    };
  }, [ref]);
}
