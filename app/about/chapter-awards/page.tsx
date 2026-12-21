import Image from "next/image";
import { about, contentMetadata } from "@/components/Article";
import PageHeader from "@/components/PageHeader";
import awards from "@/data/awards.json";
import { inline, photoSize, readContent } from "@/lib/content";

export const metadata = contentMetadata("chapter-awards");

export default function AwardsPage() {
  const { data, html } = readContent("chapter-awards");
  return (
    <>
      <PageHeader headline={data.headline} parent={about} />
      <ol className="wrap pb-16 pt-6">
        {awards.map((award, i) => {
          const size = award.photo ? photoSize(award.photo) : null;
          return (
            <li key={i} className="grid items-center gap-6 border-b border-pearl py-12 md:grid-cols-[14rem_1fr_22rem] md:gap-12">
              <p className="font-display text-4xl leading-none text-burgundy">{award.term}</p>
              <p className="prose max-w-[36rem] text-lg [&_a]:text-burgundy [&_a]:underline" dangerouslySetInnerHTML={{ __html: inline(award.text) }} />
              {award.photo && size && (
                <Image
                  src={award.photo}
                  alt={award.alt}
                  width={size.width}
                  height={size.height}
                  sizes="(min-width: 768px) 22rem, 100vw"
                  className="max-h-[26rem] w-full rounded-2xl object-cover"
                />
              )}
            </li>
          );
        })}
      </ol>
      <div className="wrap pb-28">
        <div className="prose max-w-[41rem]" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </>
  );
}
