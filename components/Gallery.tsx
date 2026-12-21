"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string; width: number; height: number };

export default function Gallery({ title, photos }: { title: string; photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const photo = index === null ? null : photos[index];

  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  useEffect(() => {
    const el = dialog.current;
    if (index !== null && el && !el.open) el.showModal();
    document.body.style.overflow = index === null ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [index]);

  function closed() {
    setIndex(null);
    opener.current?.focus();
  }

  const control = "grid size-12 place-items-center rounded-full bg-deep text-white transition-colors hover:bg-burgundy";

  return (
    <>
      <ul className="gallery wrap flex flex-wrap gap-2 pb-28 pt-8 md:gap-3">
        {photos.map((p, i) => {
          const ratio = p.width / p.height;
          return (
            <li key={p.src} style={{ "--ratio": ratio } as React.CSSProperties}>
              <button
                type="button"
                onClick={(e) => {
                  opener.current = e.currentTarget;
                  setIndex(i);
                }}
                aria-label={`Open photo ${i + 1}: ${p.alt}`}
                className="group relative block w-full overflow-hidden rounded-xl bg-pearl/40"
                style={{ aspectRatio: ratio }}
              >
                <Image
                  src={p.src}
                  alt=""
                  fill
                  priority={i < 3}
                  sizes={`(min-width: 768px) ${Math.round(Math.min(ratio * 24, 40))}rem, 100vw`}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`${title} photos`}
        onClose={closed}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const moved = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-[#14000a]/95 text-white backdrop:bg-transparent"
      >
        {photo && index !== null && (
          <div className="pointer-events-none flex h-full flex-col p-4 md:p-6 [&_button]:pointer-events-auto">
            <div className="flex items-center justify-between">
              <p aria-live="polite">
                {index + 1} of {photos.length}
              </p>
              <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Close" className={control}>
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <figure className="flex min-h-0 flex-1 flex-col items-center justify-center py-4">
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="100vw"
                className="pointer-events-auto h-auto max-h-full min-h-0 w-auto max-w-full rounded-lg object-contain"
              />
            </figure>
            <div className="flex justify-center gap-4">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={control}>
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className={control}>
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
