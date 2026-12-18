import { useEffect, useRef } from "react";

// Reveal once per mount, even when scrolling back through the page.
export function useReveal<T extends Element>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;

    node.setAttribute("data-reveal", "waiting");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.intersectionRatio >= 0.25)) {
          observer.disconnect();
          node.setAttribute("data-reveal", "playing");
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      node.removeAttribute("data-reveal");
    };
  }, []);
  return ref;
}
