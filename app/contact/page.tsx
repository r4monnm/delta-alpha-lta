import Image from "next/image";
import { contentMetadata } from "@/components/Article";
import Emphasis from "@/components/Emphasis";
import InterestForm from "@/components/InterestForm";
import { readContent, site } from "@/lib/content";

export const metadata = { ...contentMetadata("contact"), title: "Contact Us" };

const link = "font-medium text-burgundy underline underline-offset-4 hover:no-underline";

export default function ContactPage() {
  const { data, html } = readContent("contact");
  const { question, label, url } = site.interestForm;
  return (
    <div className="wrap grid gap-x-16 pb-28 pt-14 md:pt-24 lg:grid-cols-[1fr_1.25fr] lg:grid-rows-[auto_1fr] xl:gap-x-20">
      <div>
        <h1 className="text-[clamp(2.75rem,5.4vw,4.75rem)] leading-none">
          <Emphasis text={data.headline} />
        </h1>
        <div className="prose mt-6 max-w-[32rem] text-lg" dangerouslySetInnerHTML={{ __html: html }} />
      </div>

      <section id="interest-form" aria-label={label} className="-mx-5 mt-8 scroll-mt-28 sm:mx-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
        <InterestForm url={url} title={`${question} ${label}`} />
        <p className="pt-4 text-center">
          Form not loading?{" "}
          <a href={url} target="_blank" rel="noopener noreferrer" className={link}>
            Open it in a new tab
          </a>
        </p>
      </section>

      <div className="mt-16 lg:mt-10">
        <Image
          src="/images/contact.jpg"
          alt="Sisters in letter shirts on a campus lawn, those in front linking their hands"
          width={800}
          height={800}
          sizes="(min-width: 1024px) 32rem, 100vw"
          className="w-full max-w-[32rem] rounded-[2rem]"
        />
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
          {site.social.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
