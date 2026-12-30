import { useEffect, useRef, useState } from "react";

export function useMarquee() {
  const rail = useRef<HTMLDivElement>(null);
  const controls = useRef<{
    move: (step: number) => void;
    pause: (value: boolean) => void;
  } | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const row = rail.current!;
    const cards = Array.from(row.querySelectorAll("a"));
    if (cards.length < 4) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    const options = { signal: events.signal };
    let stride = 0,
      position = 0,
      last = 0,
      frame = 0;
    let visible = false,
      stopped = false,
      hovering = false,
      focused = false;
    let drag: { x: number; start: number } | null = null;
    let slide: { start: number; end: number; time: number } | null = null;

    // Position is measured in card widths including the gap. Recycle only
    // fully clipped cards so each course has a single focusable link.
    function draw() {
      const phase = ((position % cards.length) + cards.length) % cards.length;
      cards.forEach((card, i) => {
        const shift = (i + 1 <= phase ? cards.length : 0) - phase;
        card.style.transform = "translate3d(" + shift * stride + "px,0,0)";
      });
    }
    function measure() {
      stride =
        cards[0].getBoundingClientRect().width +
        parseFloat(getComputedStyle(row).columnGap);
      draw();
    }
    function canScroll() {
      return !reduced.matches && !stopped && !hovering && !focused && !drag;
    }
    function schedule() {
      if (visible && (slide || canScroll()) && !frame) {
        if (!last) last = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!frame) last = 0;
    }
    function tick(now: number) {
      frame = 0;
      if (!visible) return;
      if (slide) {
        const t = reduced.matches
          ? 1
          : Math.min(1, Math.max(0, (now - slide.time) / 500));
        position = slide.end + (slide.start - slide.end) * (1 - t) ** 3;
        if (t === 1) slide = null;
      } else if (canScroll()) {
        const pixelsPerSecond = 26;
        position +=
          ((Math.min(50, Math.max(0, now - last)) / 1000) * pixelsPerSecond) /
          stride;
      }
      last = now;
      draw();
      schedule();
    }
    function go(end: number) {
      slide = { start: position, end, time: performance.now() };
      schedule();
    }
    controls.current = {
      move(step) {
        const anchor = slide?.end ?? Math.round(position);
        go(anchor + step);
      },
      pause(value) {
        stopped = value;
        schedule();
      },
    };
    row.dataset.marquee = "";
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(row);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(row);
    reduced.addEventListener("change", schedule, options);
    row.addEventListener(
      "pointerenter",
      (e) => {
        hovering = e.pointerType === "mouse";
      },
      options,
    );
    row.addEventListener(
      "pointerleave",
      () => {
        hovering = false;
        schedule();
      },
      options,
    );
    row.addEventListener(
      "focusin",
      (e) => {
        const link = e.target as HTMLAnchorElement;
        if (!link.matches(":focus-visible")) return;
        focused = true;
        slide = null;
        position = cards.indexOf(link);
        draw();
      },
      options,
    );
    row.addEventListener(
      "focusout",
      () => {
        focused = false;
        schedule();
      },
      options,
    );
    row.addEventListener(
      "wheel",
      (event) => {
        if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY))
          return;
        event.preventDefault();
        slide = null;
        position += event.deltaX / stride;
        draw();
      },
      { signal: events.signal, passive: false },
    );
    row.addEventListener(
      "touchstart",
      (e) => {
        slide = null;
        drag = { x: e.touches[0].clientX, start: position };
      },
      options,
    );
    row.addEventListener(
      "touchmove",
      (e) => {
        if (!drag) return;
        position = drag.start + (drag.x - e.touches[0].clientX) / stride;
        draw();
      },
      options,
    );
    function release() {
      if (!drag) return;
      const delta = position - drag.start;
      const origin = drag.start;
      drag = null;
      if (Math.abs(delta) > 0.08) go(Math.round(origin) + Math.sign(delta));
      else if (delta) go(origin);
      else schedule();
    }
    row.addEventListener("touchend", release, options);
    row.addEventListener("touchcancel", release, options);
    return () => {
      events.abort();
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      controls.current = null;
      delete row.dataset.marquee;
      cards.forEach((card) => card.style.removeProperty("transform"));
    };
  }, []);
  function toggle() {
    controls.current?.pause(!paused);
    setPaused(!paused);
  }
  return {
    rail,
    paused,
    toggle,
    move: (step: number) => controls.current?.move(step),
  };
}
