"use client";

import Image from "next/image";
import { useState } from "react";

/** Shows a still image, and loads YouTube only after the visitor presses play. */
export default function VideoEmbed({ id, title, thumbnail }: { id: string; title: string; thumbnail: string }) {
  const [open, setOpen] = useState(false);

  if (open) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="aspect-video w-full rounded-2xl bg-black"
      />
    );
  }

  return (
    <button type="button" onClick={() => setOpen(true)} aria-label={`Play video: ${title}`} className="group relative block aspect-video w-full overflow-hidden rounded-2xl bg-deep">
      <Image src={thumbnail} alt="" fill sizes="(min-width: 768px) 40rem, 100vw" className="object-cover" />
      <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-burgundy text-white transition-colors group-hover:bg-plum">
        <svg viewBox="0 0 24 24" className="size-9" fill="currentColor" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
}
