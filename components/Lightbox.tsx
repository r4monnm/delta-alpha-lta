"use client";

import Image from "next/image";
import { createContext, type CSSProperties, type ReactNode, useContext, useEffect, useRef, useState } from "react";

export type LightboxPhoto = { src: string; alt: string; width: number; height: number };

const OpenPhoto = createContext<(index: number, opener: HTMLButtonElement) => void>(() => {});

/** Small photos may grow to this many times their real size. More than that looks blurry. */
const MAX_GROWTH = 2;

/** The one photo viewer for the whole site. Put LightboxButton around each thumbnail inside it. */
export default function Lightbox({ title, photos, children }: { title: string; photos: LightboxPhoto[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const photo = index === null ? null : photos[index];
  const isOpen = index !== null;

  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  useEffect(() => {
    if (!isOpen) return;
    const el = dialog.current;
    if (el && !el.open) el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function open(i: number, button: HTMLButtonElement) {
    opener.current = button;
    setIndex(i);
  }

  function closed() {
    setIndex(null);
    opener.current?.focus();
  }

  const control =
    "pointer-events-auto grid size-12 shrink-0 place-items-center rounded-full bg-burgundy text-white transition-colors hover:bg-plum";

  return (
    <OpenPhoto.Provider value={open}>
      {children}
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
        className="lightbox on-dark m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden overscroll-contain bg-[#2a0015]/85 text-white backdrop:bg-transparent"
      >
        {photo && index !== null && (
          <div className="pointer-events-none relative flex h-full flex-col p-4 md:p-6">
            <div className="flex items-center justify-between">
              <p aria-live="polite">
                {index + 1} of {photos.length}
              </p>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className={control}>
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center">
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="100vw"
                quality={85}
                loading="eager"
                className="lightbox-photo pointer-events-auto rounded-lg"
                style={{ "--ratio": photo.width / photo.height, "--largest": `${photo.width * MAX_GROWTH}px` } as CSSProperties}
              />
            </div>
            <div className="flex justify-center gap-4 md:absolute md:inset-x-6 md:top-1/2 md:-translate-y-1/2 md:justify-between">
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
    </OpenPhoto.Provider>
  );
}

type ButtonProps = { index: number; label: string; className?: string; style?: CSSProperties; children: ReactNode };

/** A thumbnail that opens its photo in the viewer. */
export function LightboxButton({ index, label, className, style, children }: ButtonProps) {
  const open = useContext(OpenPhoto);
  return (
    <button type="button" onClick={(e) => open(index, e.currentTarget)} aria-label={`Open photo ${index + 1}: ${label}`} className={className} style={style}>
      {children}
    </button>
  );
}
