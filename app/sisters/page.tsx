import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Timeline, { TimelineEntry } from "@/components/Timeline";
import { lineLabel, lines, photoSize } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sisters",
  description: "Every line of the Delta Alpha Chapter, from the Founding Line in 2005 to today.",
};

const more = [
  { label: "Bonus Sisters", href: "/sisters/bonus-sisters", photo: "/images/sisters/bonus-sisters/camila-merino.jpg" },
];

export default function SistersPage() {
  const timeline = lines.filter((line) => line.kind !== "bonus");
  return (
    <>
      <PageHeader headline="Meet the *Sisters*" />

      <Timeline>
        {timeline.map((line, i) => {
          const size = line.photo ? photoSize(line.photo) : { width: 4, height: 3 };
          return (
            <TimelineEntry
              key={line.slug}
              flip={i % 2 === 1}
              pearls={line.sisters.map((s) => s.name)}
              href={`/sisters/${line.slug}`}
              photoSize={size}
              photoMaxWidth={(36 * size.width) / size.height}
              photo={
                line.photo && (
                  <Image src={line.photo} alt="" fill sizes="(min-width: 768px) 34rem, 85vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                )
              }
            >
              <span className="font-medium text-burgundy">{lineLabel(line)}</span>
              <h2 className="mt-1 text-[clamp(2rem,3.9vw,3.4rem)] underline-offset-8 group-hover:underline">{line.name}</h2>
              <span className="mt-3 block">{line.date}</span>
              <span className="block">
                {line.sisters.length} {line.sisters.length === 1 ? "sister" : "sisters"}
              </span>
            </TimelineEntry>
          );
        })}
      </Timeline>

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
