"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export type Photo = { src: string; alt: string };

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

export function Gallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  function goTo(next: number) {
    const el = trackRef.current;
    if (!el) return;
    const target = (next + photos.length) % photos.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
    setIndex(target);
  }

  const arrowClass =
    "absolute top-1/2 flex size-tap -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-page text-ink shadow-sm hover:bg-hover active:bg-pressed";

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-photo">
      <div
        ref={trackRef}
        id="product-photos"
        role="region"
        aria-roledescription="carousel"
        aria-label="Product photos"
        tabIndex={0}
        className="flex h-full w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onScroll={(e) => {
          const el = e.currentTarget;
          setIndex(Math.round(el.scrollLeft / el.clientWidth));
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            goTo(index + (e.key === "ArrowRight" ? 1 : -1));
          }
        }}
      >
        {photos.map((photo, i) => (
          <div
            key={photo.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${photos.length}`}
            className="h-full w-full shrink-0 snap-center"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={800}
              height={600}
              data-testid={i === 0 ? "main-photo" : undefined}
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : undefined}
              sizes="(min-width: 448px) 448px, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous photo"
        aria-controls="product-photos"
        onClick={() => goTo(index - 1)}
        className={`${arrowClass} left-gap`}
      >
        <Arrow direction="left" />
      </button>
      <button
        type="button"
        aria-label="Next photo"
        aria-controls="product-photos"
        onClick={() => goTo(index + 1)}
        className={`${arrowClass} right-gap`}
      >
        <Arrow direction="right" />
      </button>

      <p
        aria-live="polite"
        className="pointer-events-none absolute right-gap bottom-gap rounded-full bg-ink px-3 text-small text-on-selected"
      >
        <span className="sr-only">Photo </span>
        {index + 1} / {photos.length}
      </p>
    </div>
  );
}
