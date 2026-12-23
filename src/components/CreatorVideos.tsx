import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { creatorVideos } from "../content/flaro";
import { hasImage, imageSrc } from "../lib/images";
import { NEW_TAB_HINT, site } from "../config/site";
import { InstagramIcon } from "./InstagramIcon";

type Item = (typeof creatorVideos.items)[number];

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Only one video plays at a time. */
const pauseOthers = (current: HTMLVideoElement) =>
  document.querySelectorAll("video").forEach((v) => v !== current && v.pause());

/**
 * A poster with a play button. Nothing is downloaded until it is pressed:
 * the poster is a lazy image and the video uses preload="none". play() runs
 * inside the click so phones allow sound.
 */
function CreatorVideo({ item }: { item: Item }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const poster = `creator-${item.slug}-poster.jpg`;
  const posterWebp = `creator-${item.slug}-poster.webp`;
  const posterUrl = imageSrc(hasImage(posterWebp) ? posterWebp : poster);
  const label = `Video by @${item.handle}: ${item.summary}`;

  const start = () => {
    const v = video.current;
    if (!v) return;
    setStarted(true);
    v.play().catch(() => {});
  };

  // The play button disappears once pressed, so hand focus to the player.
  useEffect(() => {
    if (started) video.current?.focus({ preventScroll: true });
  }, [started]);

  return (
    <figure>
      <div className="relative aspect-[9/16] overflow-hidden rounded-[var(--radius-frame)] bg-smoke">
        <video
          ref={video}
          className="absolute inset-0 size-full object-cover"
          preload="none"
          playsInline
          controls={started}
          poster={started ? posterUrl : undefined}
          tabIndex={started ? 0 : -1}
          aria-hidden={started ? undefined : true}
          aria-label={label}
          onPlay={(e) => pauseOthers(e.currentTarget)}
        >
          <source src={`/videos/creator-${item.slug}.mp4`} type="video/mp4" />
          <track
            kind="captions"
            src={`/videos/creator-${item.slug}.en.vtt`}
            srcLang="en"
            label="English"
            default={!item.onScreenCaptions}
          />
        </video>

        {!started && (
          <button
            type="button"
            onClick={start}
            aria-label={`Play video by @${item.handle}, ${mmss(item.seconds)}`}
            className="group absolute inset-0 block size-full cursor-pointer"
          >
            {hasImage(poster) && (
              <picture>
                {hasImage(posterWebp) && <source type="image/webp" srcSet={imageSrc(posterWebp)} />}
                <img
                  src={imageSrc(poster)}
                  alt=""
                  width={360}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
              </picture>
            )}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-bottle text-label shadow-[0_2px_16px_rgb(0_0_0/0.35)] transition-transform duration-200 ease-[var(--ease-rinse)] group-hover:scale-105"
            >
              <Play className="ml-1 size-6" fill="currentColor" strokeWidth={1.5} />
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-3 rounded-sm bg-label/80 px-2 py-0.5 text-xs font-semibold tabular-nums text-bottle"
            >
              {mmss(item.seconds)}
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4">
        <p className="font-semibold text-bottle [overflow-wrap:anywhere] lg:text-sm">@{item.handle}</p>
        <p className="mt-0.5 text-sm text-mist">{item.summary}</p>
      </figcaption>
    </figure>
  );
}

export function CreatorVideos() {
  return (
    <section id="creators" aria-labelledby="creators-title" className="on-black section-pad bg-label text-bottle">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2 id="creators-title" className="display text-[clamp(2.25rem,5vw,3.75rem)] lg:col-span-7">
            {creatorVideos.heading}
          </h2>
          <div className="lg:col-span-5">
            <p className="measure leading-relaxed text-mist sm:text-lg">{creatorVideos.intro}</p>
            <p className="mt-3 border-t border-smoke pt-3 text-sm font-medium text-mist">{creatorVideos.disclosure}</p>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-start gap-2.5 py-2.5 font-semibold text-bottle underline decoration-smoke underline-offset-4 transition-colors hover:decoration-bottle"
            >
              <InstagramIcon className="mt-0.5 size-5 shrink-0" />
              <span>
                Follow @{site.instagram.handle} on{" "}
                <span className="whitespace-nowrap">
                  Instagram
                  <ArrowUpRight aria-hidden="true" className="ml-1.5 inline size-4 align-[-0.15em]" strokeWidth={2} />
                </span>
                <span className="sr-only"> {NEW_TAB_HINT}</span>
              </span>
            </a>
          </div>
        </div>

        {/* Phones and tablets: a swipeable row. Desktop: five across. */}
        <ul className="-mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-3 [scrollbar-width:thin] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
          {creatorVideos.items.map((item) => (
            <li key={item.slug} className="w-[62%] shrink-0 snap-start sm:w-[38%] lg:w-auto">
              <CreatorVideo item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
