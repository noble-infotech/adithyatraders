import { useEffect, useRef } from "react";

/**
 * Lightweight parallax: moves the element on the Y axis relative to its
 * position in the viewport. speed 0.1 = subtle, 0.3 = strong.
 * Writes a CSS variable (--parallax), clamped to ±max px so the image
 * never slides past its oversized frame.
 */
export default function useParallax(speed = 0.12, max = 40) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let frame;
    const update = () => {
      const r = el.getBoundingClientRect();
      const center = r.top + r.height / 2 - window.innerHeight / 2;
      const shift = Math.max(-max, Math.min(max, -center * speed));
      el.style.setProperty("--parallax", `${shift.toFixed(1)}px`);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [speed, max]);

  return ref;
}
