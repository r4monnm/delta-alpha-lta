import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PearlStrand from "@/components/PearlStrand";
import SisterCard from "@/components/SisterCard";
import { getLine, lineLabel, lines, photoSize, site, type Line } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return lines.map((line) => ({ slug: line.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const line = getLine((await params).slug);
  if (!line) return {};
  if (line.kind === "bonus") return { title: "Bonus Sisters", description: `Bonus Sisters of the ${site.chapterName} at the ${site.university}.` };
  return {
    title: `${lineLabel(line)}: ${line.name}`,
    description: `Meet the sisters of ${line.name}, ${lineLabel(line)} of the ${site.chapterName} at the ${site.university}, ${line.date}.`,
  };
}

function Neighbor({ line, direction }: { line: Line; direction: "Previous" | "Next" }) {
  const next = direction === "Next";
  return (
    <Link href={`/sisters/${line.slug}`} rel={next ? "next" : "prev"} className={`group block py-10 ${next ? "text-right" : ""}`}>
      <span className="block">
        {direction}
        {line.kind !== "bonus" && `: ${lineLabel(line)}`}
      </span>
      <span className="mt-1 block font-display text-2xl leading-tight text-burgundy underline-offset-4 group-hover:underline md:text-4xl">{line.name}</span>
    </Link>
  );
}

export default async function LinePage({ params }: Props) {
  const line = getLine((await params).slug);
  if (!line) notFound();

  const index = lines.indexOf(line);
  const previous = lines[index - 1];
  const next = lines[index + 1];
  const size = line.photo ? photoSize(line.photo) : null;
  const solo = line.sisters.length === 1;

  return (
    <>
      <header className="on-dark bg-burgundy text-white">
        <div className={`wrap grid items-center gap-10 pb-10 pt-12 md:pt-16 ${size ? "lg:grid-cols-[1fr_1.5fr] lg:gap-14" : ""}`}>
          <div>
            <Link href="/sisters" className="font-medium underline underline-offset-4 hover:no-underline">
              All lines
            </Link>
            {line.kind !== "bonus" && <p className="mt-8 font-display text-3xl italic text-pearl md:text-4xl">{lineLabel(line)}</p>}
            <h1 className="mt-3 text-[clamp(2.75rem,5vw,4.75rem)] leading-none text-white">{line.name}</h1>
            {line.date && <p className="mt-6 text-lg">{line.date}</p>}
            <span aria-hidden="true" className="mt-6 flex gap-0.5">
              {line.sisters.map((s) => (
                <span key={s.name} className="pearl size-5 rounded-full" />
              ))}
            </span>
          </div>
          {line.photo && size && (
            <Image
              src={line.photo}
              alt={solo ? line.sisters[0].name : `The sisters of ${line.name}`}
              width={size.width}
              height={size.height}
              priority
              sizes="(min-width: 1024px) 46rem, 100vw"
              style={{ maxWidth: `${(42 * size.width) / size.height}rem` }}
              className="mx-auto h-auto w-full rounded-[1.75rem]"
            />
          )}
        </div>
        <PearlStrand fill="var(--color-burgundy)" className="bg-paper" />
      </header>

      <section aria-label="Sisters" className="wrap pb-24 pt-10 md:pt-14">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 md:gap-x-8 md:gap-y-16 lg:grid-cols-4">
          {line.sisters.map((sister) => (
            <SisterCard key={sister.name} sister={sister} />
          ))}
        </ul>
      </section>

      <nav aria-label="Lines" className="bg-white">
        <div className="wrap grid grid-cols-2 gap-6">
          <div>{previous && <Neighbor line={previous} direction="Previous" />}</div>
          <div>{next && <Neighbor line={next} direction="Next" />}</div>
        </div>
      </nav>
    </>
  );
}
