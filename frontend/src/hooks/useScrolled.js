import { useEffect, useState } from "react";

/** Returns { scrolled, progress } — scrolled past `offset` px, and page progress 0..1. */
export default function useScrolled(offset = 40) {
  const [state, setState] = useState({ scrolled: false, progress: 0 });

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setState({ scrolled: y > offset, progress: max > 0 ? y / max : 0 });
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [offset]);

  return state;
}
