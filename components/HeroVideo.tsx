"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Phones only autoplay video that is muted and inline before play() is called.
    video.defaultMuted = true;
    video.muted = true;
    setPlaying(!video.paused);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
    } else {
      // Rejected when the phone blocks autoplay (iOS Low Power Mode). The poster stays up.
      video.play().catch(() => setPlaying(false));
    }
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (!video.paused) return video.pause();
    // Under reduced motion no <source> matches, so load the file when the visitor asks for it.
    if (!video.currentSrc) video.src = "/video/hero.mp4";
    video.play().catch(() => setPlaying(false));
  }

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        poster="/video/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/video/hero.webm" type="video/webm; codecs=vp9" media="(prefers-reduced-motion: no-preference)" />
        <source src="/video/hero.mp4" type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
      </video>
      <div className="hero-shade absolute inset-0" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}
        className="absolute bottom-5 right-5 z-10 grid size-11 place-items-center rounded-full border border-white/50 bg-deep/60 text-white transition-colors hover:bg-burgundy md:bottom-8 md:right-8"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" />}
        </svg>
      </button>
    </>
  );
}
