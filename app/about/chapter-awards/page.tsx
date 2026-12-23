import Image from "next/image";
import { about, contentMetadata } from "@/components/Article";
import Lightbox, { LightboxButton } from "@/components/Lightbox";
import PageHeader from "@/components/PageHeader";
import Timeline, { TimelineEntry } from "@/components/Timeline";
import awards from "@/data/awards.json";
import { inline, photoSize, readContent } from "@/lib/content";

export const metadata = contentMetadata("chapter-awards");

/** The award name is the first bold phrase in its text, without the quotation marks around it. */
function awardName(text: string) {
  const name = text.match(/\*\*(.+?)\*\*/)?.[1].replace(/^["“]|["”.,]+$/g, "");
  return name && name[0].toUpperCase() + name.slice(1);
}

export default function AwardsPage() {
  const { data, html } = readContent("chapter-awards");
  const photos = awards.flatMap((a) => (a.photo ? [{ src: a.photo, alt: a.alt, ...photoSize(a.photo) }] : []));
  return (
    <>
      <PageHeader headline={data.headline} parent={about} />
      <Lightbox title="Chapter Awards" photos={photos}>
        <Timeline>
          {awards.map((award, i) => {
            const index = photos.findIndex((p) => p.src === award.photo);
            const size = photos[index] ?? { width: 4, height: 3 };
            const name = awardName(award.text);
            return (
              <TimelineEntry
                key={i}
                flip={i % 2 === 1}
                pearls={[award.term]}
                photoSize={size}
                photoMaxWidth={Math.min(17, (13.5 * size.width) / size.height)}
                photoCorners="rounded-xl"
                photo={
                  award.photo && (
                    <LightboxButton index={index} label={award.alt} className="group absolute inset-0 block size-full rounded-xl focus-visible:-outline-offset-3">
                      <Image src={award.photo} alt="" fill sizes="17rem" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    </LightboxButton>
                  )
                }
              >
                <span className="font-medium text-burgundy">{award.term}</span>
                {name && <h2 className="mt-1 text-[clamp(1.6rem,2.4vw,2.1rem)]">{name}</h2>}
                <span
                  className={`prose mt-3 block max-w-[32rem] [&_a]:text-burgundy [&_a]:underline ${i % 2 === 1 ? "md:ml-auto" : ""}`}
                  dangerouslySetInnerHTML={{ __html: inline(award.text) }}
                />
              </TimelineEntry>
            );
          })}
        </Timeline>
      </Lightbox>
      <div className="wrap pb-28 pt-16 md:pt-20">
        <div className="prose max-w-[41rem]" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </>
  );
}
