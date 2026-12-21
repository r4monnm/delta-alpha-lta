import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { lineLabel, lines, photoSize } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sisters",
  description: "Every line of the Delta Alpha Chapter, from the Founding Line in 2005 to today.",
};

const more = [
  { label: "Bonus Sisters", href: "/sisters/bonus-sisters", photo: "/images/sisters/bonus-sisters/camila-merino.jpg" },
  { label: "Sister Spotlight", href: "/sisters/sister-spotlight", photo: "/images/media/sisterhood/32.jpg" },
];

export default function SistersPage() {
  const timeline = lines.filter((line) => line.kind !== "bonus");
  return (
    <>
      <PageHeader headline="Meet the *Sisters*" />

      <ol className="strand wrap relative pt-10">
        {timeline.map((line, i) => {
          const flip = i % 2 === 1;
          const size = line.photo ? photoSize(line.photo) : { width: 4, height: 3 };
          return (
            <li key={line.slug} className="relative grid grid-cols-[1.25rem_1fr] gap-x-6 pb-16 md:grid-cols-[1fr_5rem_1fr] md:gap-x-8 md:pb-24">
              <span aria-hidden="true" className="relative z-10 row-span-2 flex flex-col items-center justify-center gap-px md:col-start-2 md:row-span-1 md:row-start-1">
                {line.sisters.map((s) => (
                  <span key={s.name} className="pearl size-[1.125rem] rounded-full md:size-5" />
                ))}
              </span>
              <Link href={`/sisters/${line.slug}`} className="group col-start-2 grid gap-5 md:contents">
                <span
                  style={{ aspectRatio: `${size.width} / ${size.height}`, maxWidth: `${(36 * size.width) / size.height}rem` }}
                  className={`relative block w-full self-center overflow-hidden rounded-[1.75rem] bg-pearl/40 md:row-start-1 ${flip ? "md:col-start-3" : "md:col-start-1 md:justify-self-end"}`}
                >
                  {line.photo && (
                    <Image src={line.photo} alt="" fill sizes="(min-width: 768px) 34rem, 85vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  )}
                </span>
                <span className={`block self-center md:row-start-1 ${flip ? "md:col-start-1 md:text-right" : "md:col-start-3"}`}>
                  <span className="font-medium text-burgundy">{lineLabel(line)}</span>
                  <h2 className="mt-1 text-[clamp(2rem,3.9vw,3.4rem)] underline-offset-8 group-hover:underline">{line.name}</h2>
                  <span className="mt-3 block">{line.date}</span>
                  <span className="block">
                    {line.sisters.length} {line.sisters.length === 1 ? "sister" : "sisters"}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      <section className="bg-white py-24">
        <div className="wrap">
          <h2 className="title">
            More <em>sisters</em>
          </h2>
          <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {more.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="group block">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                    <Image src={item.photo} alt="" fill sizes="(min-width: 768px) 26rem, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <h3 className="mt-4 text-3xl underline-offset-4 group-hover:underline">{item.label}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
