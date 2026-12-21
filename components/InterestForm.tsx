"use client";

import { useRef, useState } from "react";

/** The chapter's Google Form. It is tall enough to show every question without a second scrollbar. */
export default function InterestForm({ url, title }: { url: string; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const loads = useRef(0);
  const [sent, setSent] = useState(false);

  return (
    <iframe
      ref={frame}
      src={`${url}?embedded=true`}
      title={title}
      onLoad={() => {
        // The form loads again after Submit. Bring its confirmation message into view.
        loads.current += 1;
        if (loads.current < 2) return;
        setSent(true);
        requestAnimationFrame(() => frame.current?.scrollIntoView({ block: "start" }));
      }}
      className={`block w-full scroll-mt-28 border-0 ${sent ? "h-[40rem]" : "h-[3600px] sm:h-[3150px]"}`}
    />
  );
}
