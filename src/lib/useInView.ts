import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks whether an element is on screen, and whether it has been scrolled
 * past (it sits above the viewport).
 */
export function useInView<T extends Element>(ref: RefObject<T | null>, rootMargin = "0px") {
  const [state, setState] = useState({ inView: false, above: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) =>
        setState({
          inView: entry.isIntersecting,
          above: !entry.isIntersecting && entry.boundingClientRect.bottom < 0,
        }),
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return state;
}
