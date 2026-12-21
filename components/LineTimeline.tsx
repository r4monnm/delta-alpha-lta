"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useRef } from "react";

export type TimelineLine = {
  slug: string;
  label: string;
  name: string | null;
  date: string | null;
  photo: string | null;
  /** Photo width divided by height, so the whole photo shows. */
  ratio: number;
  sisters: number;
};

/** A thread runs through every line. Each pearl on it is one sister. */
export default function LineTimeline({ lines }: { lines: TimelineLine[] }) {
  const track = useRef<HTMLUListElement>(null);

  function move(direction: 1 | -1) {
    const el = track.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.8 });
  }

  const arrow =
    "grid size-12 place-items-center rounded-full border border-burgundy text-burgundy transition-colors hover:bg-burgundy hover:text-white";

  return (
    <div>
      <div className="wrap mb-8 hidden justify-end gap-3 md:flex">
        {([-1, 1] as const).map((d) => (
          <button key={d} type="button" onClick={() => move(d)} aria-label={d < 0 ? "Earlier lines" : "Later lines"} className={arrow}>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d={d < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
            </svg>
          </button>
        ))}
      </div>
      <ul
        ref={track}
        className="timeline-track flex snap-x snap-proximity overflow-x-auto scroll-smooth pb-8 motion-reduce:scroll-auto"
      >
        {lines.map((line) => (
          <li key={line.slug} style={{ "--ratio": line.ratio } as CSSProperties} className="timeline-line relative shrink-0 snap-start">
            <Link href={`/sisters/${line.slug}`} className="group block pr-5">
              <div className="timeline-photo relative overflow-hidden rounded-2xl bg-pearl/40">
                {line.photo && (
                  <Image
                    src={line.photo}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 420px, 340px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div aria-hidden="true" className="relative -mr-5 flex h-16 items-center">
                <span className="absolute inset-x-0 top-1/2 h-px bg-mauve" />
                <span className="relative flex gap-px">
                  {Array.from({ length: line.sisters }, (_, i) => (
                    <span key={i} className="pearl size-4 rounded-full" />
                  ))}
                </span>
              </div>
              <h3 className="text-2xl underline-offset-4 group-hover:underline">{line.name}</h3>
              <p className="mt-2 font-medium text-burgundy">{line.label}</p>
              <p className="text-[0.95rem]">{line.date}</p>
              <p className="text-[0.95rem]">
                {line.sisters} {line.sisters === 1 ? "sister" : "sisters"}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
