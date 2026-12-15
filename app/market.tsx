import { useEffect, useRef, useState } from "react";

// Each cell in the 3 x 2 photo sheet occupies one face of the moving arc.
const photos = [
  "0% 0%",
  "50% 0%",
  "100% 100%",
  "100% 0%",
  "50% 100%",
  "0% 100%",
];

const BOOST = 9; // load-in spin speed, as a multiple of normal speed
const HOLD = 900; // ms at full boost while the cards pop in
const SETTLE = 3000; // ms to ease from the boost back to normal speed
const HOVER_RATE = 0.2; // speed while the pointer is over a card

export default function MarketGallery({ start }: { start: boolean }) {
  const [paused, setPaused] = useState(false);
  const gallery = useRef<HTMLDivElement>(null);

  // Drives the reel speed: once the portrait has loaded the reel spins fast
  // and eases down to normal (as on the reference site), and hovering a card
  // smoothly slows it down. Both multiply into the animations' playbackRate.
  useEffect(() => {
    const el = gallery.current;
    if (!el || !start) return;
    const reels = el
      .getAnimations({ subtree: true })
      .filter(
        (animation) =>
          animation instanceof CSSAnimation &&
          animation.animationName === "reel",
      );
    if (!reels.length) return;
    const begin = performance.now();
    let slow = 1;
    let target = 1;
    let frame = 0;
    let running = false;
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - begin - HOLD) / SETTLE, 0), 1);
      const boost = 1 + (BOOST - 1) * (1 - t) ** 3;
      slow += (target - slow) * 0.08;
      if (Math.abs(target - slow) < 0.002) slow = target;
      for (const animation of reels) animation.playbackRate = boost * slow;
      running = t < 1 || slow !== target;
      if (running) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };
    const onCard = (event: PointerEvent) => event.target !== el;
    const over = (event: PointerEvent) => {
      if (!onCard(event)) return;
      target = HOVER_RATE;
      wake();
    };
    const out = (event: PointerEvent) => {
      if (!onCard(event)) return;
      target = 1;
      wake();
    };
    el.addEventListener("pointerover", over);
    el.addEventListener("pointerout", out);
    wake();
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerover", over);
      el.removeEventListener("pointerout", out);
      for (const animation of reels) animation.playbackRate = 1;
    };
  }, [start]);

  return (
    <>
      <div
        ref={gallery}
        className={paused ? "gallery paused" : "gallery"}
        aria-hidden="true"
      >
        {[...photos, ...photos].map((position, index) => (
          <div
            key={index}
            style={{
              backgroundPosition: position,
              // First value: position on the reel. Second: when the card pops in.
              animationDelay: `-${index * 4 + 1.5}s, ${0.6 + ((index * 5) % 12) * 0.08}s`,
              transform: `rotateY(${index * 12 - 66}deg)`,
            }}
          />
        ))}
      </div>
      <button
        className="playback"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play gallery" : "Pause gallery"}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={paused ? "M3 1L15 8 3 15Z" : "M3 2h3v12H3zm7 0h3v12h-3z"} />
        </svg>
      </button>
    </>
  );
}
