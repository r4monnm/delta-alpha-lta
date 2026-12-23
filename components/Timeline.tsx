import Link from "next/link";
import type { ReactNode } from "react";

/** The thread that runs down the page. Used by the Sisters and Chapter Awards pages. */
export default function Timeline({ children }: { children: ReactNode }) {
  return <ol className="strand wrap relative pt-10">{children}</ol>;
}

type EntryProps = {
  /** Entries alternate sides on wide screens. */
  flip: boolean;
  /** One name for each pearl on the thread. */
  pearls: string[];
  /** Makes the whole entry a link. */
  href?: string;
  photo: ReactNode;
  photoSize: { width: number; height: number };
  /** The widest the photo can be, in rem. */
  photoMaxWidth: number;
  /** Small photos need smaller corners, so nobody at the edge is trimmed. */
  photoCorners?: string;
  children: ReactNode;
};

export function TimelineEntry({ flip, pearls, href, photo, photoSize, photoMaxWidth, photoCorners = "rounded-[1.75rem]", children }: EntryProps) {
  const body = (
    <>
      {photo && (
        <span
          style={{ aspectRatio: `${photoSize.width} / ${photoSize.height}`, maxWidth: `${photoMaxWidth}rem` }}
          className={`relative block w-full self-center overflow-hidden ${photoCorners} bg-pearl/40 md:row-start-1 ${flip ? "md:col-start-3" : "md:col-start-1 md:justify-self-end"}`}
        >
          {photo}
        </span>
      )}
      <span className={`block self-center md:row-start-1 ${flip ? "md:col-start-1 md:text-right" : "md:col-start-3"}`}>{children}</span>
    </>
  );
  const bodyClass = "group col-start-2 grid gap-5 md:contents";
  return (
    <li className="relative grid grid-cols-[1.25rem_1fr] gap-x-6 pb-16 md:grid-cols-[1fr_5rem_1fr] md:gap-x-8 md:pb-24">
      <span aria-hidden="true" className="relative z-10 row-span-2 flex flex-col items-center justify-center gap-px md:col-start-2 md:row-span-1 md:row-start-1">
        {pearls.map((name) => (
          <span key={name} className="pearl size-[1.125rem] rounded-full md:size-5" />
        ))}
      </span>
      {href ? (
        <Link href={href} className={bodyClass}>
          {body}
        </Link>
      ) : (
        <div className={bodyClass}>{body}</div>
      )}
    </li>
  );
}
