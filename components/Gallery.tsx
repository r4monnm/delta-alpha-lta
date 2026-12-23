import Image from "next/image";
import type { CSSProperties } from "react";
import Lightbox, { LightboxButton, type LightboxPhoto } from "./Lightbox";

export default function Gallery({ title, photos }: { title: string; photos: LightboxPhoto[] }) {
  return (
    <Lightbox title={title} photos={photos}>
      <ul className="gallery wrap flex flex-wrap gap-2 pb-28 pt-8 md:gap-3">
        {photos.map((p, i) => {
          const ratio = p.width / p.height;
          return (
            <li key={p.src} style={{ "--ratio": ratio } as CSSProperties}>
              <LightboxButton
                index={i}
                label={p.alt}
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
              </LightboxButton>
            </li>
          );
        })}
      </ul>
    </Lightbox>
  );
}
