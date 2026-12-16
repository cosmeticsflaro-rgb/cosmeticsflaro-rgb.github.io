import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { productGallery } from "../content/flaro";
import { hasImage, imageSrc } from "../lib/images";

/**
 * Swipeable product gallery: native scroll-snap (touch swipe on phones),
 * previous/next buttons, arrow keys, and a thumbnail strip.
 */
export function ProductGallery() {
  const shots = productGallery.filter((g) => hasImage(g.file));
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = shots.length;

  const go = (i: number) => {
    const el = track.current;
    if (!el || n === 0) return;
    const next = (i + n) % n;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: next * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
    setActive(next);
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== active && i >= 0 && i < n) setActive(i);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
  };

  // On resize/rotation, keep the current photo in place (scrollLeft is in
  // pixels, so a new width would otherwise leave the track between slides).
  const activeRef = useRef(active);
  activeRef.current = active;
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let width = el.clientWidth;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      el.scrollTo({ left: activeRef.current * width, behavior: "auto" });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Keep the active thumbnail visible without scrolling the page.
  useEffect(() => {
    const c = strip.current, t = thumbs.current[active];
    if (!c || !t) return;
    if (t.offsetLeft < c.scrollLeft) c.scrollLeft = t.offsetLeft - 4;
    else if (t.offsetLeft + t.offsetWidth > c.scrollLeft + c.clientWidth)
      c.scrollLeft = t.offsetLeft + t.offsetWidth - c.clientWidth + 4;
  }, [active]);

  if (n === 0) return null;

  return (
    <div className="lg:sticky lg:top-28">
      <div role="region" aria-roledescription="carousel" aria-label="Product photos" className="relative">
        <div
          ref={track}
          onScroll={onScroll}
          onKeyDown={onKeyDown}
          tabIndex={0}
          aria-label="Product photos. Use the left and right arrow keys to browse."
          className="flex aspect-square snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-[var(--radius-frame)] border border-hairline bg-bottle [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {shots.map((s, i) => (
            <div
              key={s.file}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}`}
              className="aspect-square w-full shrink-0 snap-center snap-always"
            >
              <picture>
                <source type="image/webp" srcSet={imageSrc(s.webp)} />
                <img
                  src={imageSrc(s.file)}
                  alt={s.alt}
                  width={s.width}
                  height={s.height}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                  className="size-full object-contain"
                />
              </picture>
            </div>
          ))}
        </div>

        {n > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(active - 1)}
              className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-bottle/90 text-label shadow-sm backdrop-blur-sm transition-colors hover:bg-bottle"
            >
              <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={2} />
              <span className="sr-only">Previous photo</span>
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-bottle/90 text-label shadow-sm backdrop-blur-sm transition-colors hover:bg-bottle"
            >
              <ChevronRight aria-hidden="true" className="size-5" strokeWidth={2} />
              <span className="sr-only">Next photo</span>
            </button>
            <span
              aria-hidden="true"
              className="absolute bottom-3 right-3 rounded-full bg-label/75 px-2.5 py-1 text-xs font-semibold tabular-nums text-bottle"
            >
              {active + 1} / {n}
            </span>
          </>
        )}
      </div>

      {n > 1 && (
        <ul ref={strip} className="mt-3 flex gap-2.5 overflow-x-auto p-1 [scrollbar-width:thin]" aria-label="Choose a photo">
          {shots.map((s, i) => (
            <li key={s.file} className="shrink-0">
              <button
                ref={(el) => {
                  thumbs.current[i] = el;
                }}
                type="button"
                onClick={() => go(i)}
                aria-current={i === active}
                aria-label={`Show photo ${i + 1} of ${n}`}
                className={`block size-16 overflow-hidden rounded-[var(--radius-frame)] border border-hairline bg-bottle transition-[opacity,box-shadow] sm:size-[4.5rem] ${
                  i === active ? "opacity-100 ring-2 ring-label ring-offset-2" : "opacity-55 hover:opacity-100"
                }`}
              >
                <img src={imageSrc(s.thumb)} alt="" width={72} height={72} loading="lazy" className="size-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
