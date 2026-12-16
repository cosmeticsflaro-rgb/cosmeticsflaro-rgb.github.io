import type { LucideIcon } from "lucide-react";
import { hasImage, imageSrc } from "../lib/images";

/**
 * A fixed-ratio image slot. If public/images/<file> exists it renders the
 * photo; otherwise it renders a quiet placeholder at the same ratio (see
 * MISSING_ASSETS.md). In `npm run dev` the placeholder also prints the
 * expected file name and size so it's obvious what to drop in.
 */
export function ImageSlot({
  file,
  alt,
  width,
  height,
  icon: Icon,
  className = "",
}: {
  file: string;
  alt: string;
  width: number;
  height: number;
  icon: LucideIcon;
  className?: string;
}) {
  const ratio = `${width} / ${height}`;

  if (hasImage(file)) {
    const webp = file.replace(/\.(jpe?g|png)$/i, ".webp");
    return (
      <picture>
        {webp !== file && hasImage(webp) && <source type="image/webp" srcSet={imageSrc(webp)} />}
        <img
          src={imageSrc(file)}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          style={{ aspectRatio: ratio }}
          className={`block w-full rounded-[var(--radius-frame)] object-cover ${className}`}
        />
      </picture>
    );
  }

  return (
    <div
      aria-hidden="true"
      data-missing-asset={file}
      style={{ aspectRatio: ratio }}
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-[var(--radius-frame)] bg-porcelain ${className}`}
    >
      {/* fine water-line texture */}
      <svg className="absolute inset-0 size-full text-hairline" preserveAspectRatio="none" viewBox="0 0 100 75">
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${12 + i * 9} Q 25 ${8 + i * 9} 50 ${12 + i * 9} T 100 ${12 + i * 9}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.25"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <span className="relative flex size-20 items-center justify-center rounded-full bg-bottle">
        <Icon className="size-8 text-label" strokeWidth={1.25} />
      </span>
      {import.meta.env.DEV && (
        <span className="absolute inset-x-2 bottom-2 rounded-sm bg-bottle/90 px-2 py-1 text-center font-mono text-[11px] leading-snug text-graphite">
          public/images/{file} · {width}×{height}
        </span>
      )}
    </div>
  );
}
