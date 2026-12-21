import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Emphasis from "@/components/Emphasis";
import HeroVideo from "@/components/HeroVideo";
import LineTimeline from "@/components/LineTimeline";
import PearlStrand from "@/components/PearlStrand";
import home from "@/data/home.json";
import { lineLabel, lines, photoSize, readContent, site } from "@/lib/content";

const intro = readContent("home");

export const metadata: Metadata = { description: intro.data.metaDescription };

export default function HomePage() {
  const { founded, lines: lineCount, sisters } = site.stats;
  const timeline = lines
    .filter((line) => line.kind !== "bonus")
    .map((line) => ({ line, photo: line.homePhoto ?? line.photo }))
    .map(({ line, photo }) => ({ line, photo, size: photo ? photoSize(photo) : { width: 4, height: 3 } }))
    .map(({ line, photo, size }) => ({
      slug: line.slug,
      label: lineLabel(line),
      name: line.name,
      date: line.date,
      photo,
      ratio: size.width / size.height,
      sisters: line.sisters.length,
    }));

  return (
    <>
      <section className="on-dark relative isolate flex h-[calc(100svh-4.5rem)] min-h-[34rem] max-h-[52rem] items-end overflow-hidden bg-deep md:h-[85vh] md:max-h-[85vh]">
        <HeroVideo />
        <div className="wrap relative pb-24 md:pb-20">
          <h1 className="max-w-[11ch] text-[clamp(3.4rem,8.6vw,7.5rem)] leading-[0.95] text-white">
            <Emphasis text={intro.data.headline} />
          </h1>
          <p className="mt-6 max-w-[34rem] text-balance text-lg text-white md:text-xl">{intro.data.subhead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/sisters" className="rounded-full bg-white px-7 py-3.5 font-semibold text-burgundy transition-colors hover:bg-pearl">
              Meet the Sisters
            </Link>
            <Link href="/contact" className="rounded-full border border-white px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white hover:text-burgundy">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap grid items-center gap-10 pb-12 pt-20 md:pt-28 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <h2 className="title">
            <Emphasis text={intro.data.introHeading} />
          </h2>
          <div className="prose mt-8 max-w-[36rem]" dangerouslySetInnerHTML={{ __html: intro.html }} />
          <Link href="/about" className="mt-8 inline-block font-semibold text-burgundy underline underline-offset-4 hover:no-underline">
            About the chapter
          </Link>
        </div>
        <Image
          src={home.introPhoto.src}
          alt={home.introPhoto.alt}
          width={1100}
          height={733}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="w-full rounded-[2rem]"
        />
      </section>

      <PearlStrand className="mt-6" />

      <section aria-label="Chapter facts" className="wrap pb-24 pt-10 md:pb-32">
        <dl className="grid grid-cols-2 gap-10 text-center md:grid-cols-[1.7fr_1fr_1fr] md:items-end">
          <div className="col-span-2 md:col-span-1">
            <dt className="text-lg">{founded.label}</dt>
            <dd className="mt-1 whitespace-nowrap font-display text-[clamp(2.6rem,5.2vw,4.75rem)] leading-none text-burgundy">{founded.value}</dd>
          </div>
          {[lineCount, sisters].map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-lg">{stat.label}</dt>
              <dd className="font-display text-[clamp(3.5rem,7vw,6.25rem)] leading-none text-burgundy">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-white py-24 md:py-32">
        <div className="wrap">
          <h2 className="title text-center">
            Our <em>principles</em>
          </h2>
          <ul className="mt-14 grid gap-14 md:grid-cols-3 md:gap-8 lg:gap-14">
            {site.principles.map((p) => (
              <li key={p.word} className="text-center">
                <div className="relative mx-auto aspect-square w-full max-w-[21rem]">
                  <div className="absolute inset-[5%] overflow-hidden rounded-full">
                    <Image src={p.photo} alt={p.alt} fill sizes="(min-width: 768px) 30vw, 21rem" className="object-cover" style={{ objectPosition: p.focus }} />
                  </div>
                  <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0">
                    <circle cx="100" cy="100" r="97" fill="none" stroke="#a1798c" strokeWidth="3.4" strokeLinecap="round" pathLength="120" strokeDasharray="0 1" />
                  </svg>
                </div>
                <h3 className="mt-6 text-[2.75rem]">{p.word}</h3>
                {p.description && <p className="mx-auto mt-3 max-w-[20rem]">{p.description}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Our motto" className="bg-burgundy">
        <PearlStrand fill="#fff" />
        <blockquote className="wrap pb-20 pt-12 text-center font-display text-[clamp(2.4rem,7.4vw,6.75rem)] leading-[1.02] tracking-[-0.02em] text-white md:pb-28 md:pt-16">
          “Latin by tradition, <em className="block">not by definition”</em>
        </blockquote>
      </section>

      <section className="wrap py-24 md:py-32">
        <h2 className="title">
          Our <em>sisterhood</em>
        </h2>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-12 md:gap-x-6 md:gap-y-12">
          {home.mediaPreview.map((item, i) => (
            <li key={item.href} className={["col-span-2 md:col-span-7", "col-span-2 md:col-span-5 md:self-end", "md:col-span-4", "md:col-span-4", "col-span-2 md:col-span-4"][i]}>
              <Link href={item.href} className="group block">
                <div className={`relative overflow-hidden rounded-2xl ${i > 1 && i < 4 ? "aspect-square md:aspect-[3/2]" : "aspect-[3/2]"}`}>
                  <Image
                    src={item.photo}
                    alt={item.alt}
                    fill
                    sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-4 text-2xl underline-offset-4 group-hover:underline md:text-3xl">{item.label}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="overflow-hidden bg-white pb-14 pt-24 md:pb-20 md:pt-32">
        <div className="wrap mb-10 md:-mb-12">
          <h2 className="title">
            Meet the <em>sisters</em>
          </h2>
        </div>
        <LineTimeline lines={timeline} />
      </section>

      <section className="wrap py-24 md:py-32">
        <h2 className="title">
          Connect <em>with us</em>
        </h2>
        <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-xl">
          {site.interestForm.question}
          <Link href="/contact#interest-form" className="rounded-full bg-burgundy px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-plum">
            {site.interestForm.label}
          </Link>
        </p>
        <ul className="mt-10 border-t border-pearl">
          {site.social.map((s) => (
            <li key={s.name} className="border-b border-pearl">
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-wrap items-baseline justify-between gap-x-6 py-6 font-display text-4xl text-burgundy md:text-5xl"
              >
                <span className="underline-offset-8 group-hover:underline">{s.name}</span>
                <span className="font-sans text-base text-charcoal md:text-lg">{s.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
