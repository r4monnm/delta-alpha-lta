import Image from "next/image";
import { about, contentMetadata } from "@/components/Article";
import PageHeader from "@/components/PageHeader";
import PearlStrand from "@/components/PearlStrand";
import scholarship from "@/data/scholarship.json";
import { inline, readContent } from "@/lib/content";

export const metadata = contentMetadata("la-mujer-universal");

export default function ScholarshipPage() {
  const { data, html } = readContent("la-mujer-universal");
  return (
    <>
      <PageHeader headline={data.headline} parent={about} />
      <section className="wrap grid items-center gap-12 pb-24 pt-10 md:grid-cols-[1fr_18rem] md:gap-20 lg:px-32">
        <div>
          <div className="prose text-lg" dangerouslySetInnerHTML={{ __html: html }} />
          <p className="mt-8 rounded-2xl bg-burgundy px-7 py-6 text-lg text-white" dangerouslySetInnerHTML={{ __html: inline(scholarship.status) }} />
        </div>
        <Image
          src="/images/about/scholarship/graduate.png"
          alt="Silhouette of a graduate holding books on a burgundy glitter background"
          width={779}
          height={1193}
          sizes="18rem"
          className="mx-auto w-full max-w-[16rem] rounded-2xl"
        />
      </section>

      <section className="bg-white py-24 md:py-32">
        <div className="wrap">
          <h2 className="title text-center">
            Recent <em>recipients</em>
          </h2>
          <ul className="mt-16 grid gap-16 md:grid-cols-3 md:gap-10">
            {scholarship.recipients.map((r) => (
              <li key={r.year}>
                <div className="relative mx-auto aspect-square w-full max-w-[15rem] overflow-hidden rounded-full">
                  <Image src={r.photo} alt={r.name} fill sizes="15rem" className="object-cover object-[50%_25%]" />
                </div>
                <h3 className="mt-6 text-center text-3xl">{r.name}</h3>
                <p className="mt-2 text-center font-medium text-burgundy">{r.year} Recipient</p>
                <p className="text-center">{r.college}</p>
                <blockquote className="mt-5 italic">“{r.quote}”</blockquote>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap grid gap-20 py-24 md:py-32 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl md:text-5xl">
            Past <em>winners</em>
          </h2>
          <ul className="mt-8 border-t border-pearl">
            {scholarship.winners.map((w) => (
              <li key={w.year + w.name} className="grid grid-cols-[4rem_1fr] gap-x-4 border-b border-pearl py-3">
                <span className="font-display text-xl text-burgundy">{w.year}</span>
                <span>
                  {w.name}, <em>{w.college}{w.grant && "*"}</em>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.95rem] italic">*{scholarship.grantNote}</p>
        </div>
        <div>
          <h2 className="text-4xl md:text-5xl">
            Eligibility <em>requirements</em>
          </h2>
          <p className="mt-8 font-semibold text-burgundy">To be eligible for this scholarship, applicants must:</p>
          <ul className="mt-4 space-y-4">
            {scholarship.eligibility.map((rule) => (
              <li key={rule} className="grid grid-cols-[1rem_1fr] gap-4">
                <span aria-hidden="true" className="pearl mt-1.5 size-4 rounded-full" />
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-burgundy">
        <PearlStrand fill="var(--color-paper)" />
        <p className="wrap max-w-[60rem] text-balance pb-24 pt-14 text-center font-display text-[clamp(2.1rem,5vw,4rem)] italic leading-[1.1] text-white">
          {scholarship.closing}
        </p>
      </section>
    </>
  );
}
