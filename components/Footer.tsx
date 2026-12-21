import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/content";

export default function Footer() {
  const link = "inline-block py-1 leading-snug text-pearl underline-offset-4 hover:text-white hover:underline";
  const groups = nav.filter((item) => item.children);
  const singles = nav.filter((item) => !item.children);

  return (
    <footer className="on-dark bg-deep text-pearl">
      <div className="wrap py-16 md:py-20">
        <div className="flex flex-col gap-8 border-b border-white/15 pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <Image
              src="/brand/lta-wordmark-grey.png"
              alt="Lambda Theta Alpha Latin Sorority, Incorporated"
              width={2338}
              height={358}
              sizes="600px"
              quality={85}
              className="h-auto w-[260px] md:w-[300px]"
            />
            <p className="mt-4">
              {site.chapterName}, {site.university}
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {site.social.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="grid gap-10 pt-12 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-[1fr_2.6fr_1fr_auto]">
          {groups.map((group) => {
            const wide = group.children!.length > 8;
            return (
              <div key={group.label} className={wide ? "sm:order-last sm:col-span-2 lg:order-none lg:col-span-1" : ""}>
                <h2 className="mb-3 text-xl text-white">
                  {group.overview ? <Link href={group.overview} className="underline-offset-4 hover:underline">{group.label}</Link> : group.label}
                </h2>
                <ul className={wide ? "columns-2 gap-6 md:columns-3" : ""}>
                  {group.children!.map((child) => (
                    <li key={child.href} className="break-inside-avoid">
                      <Link href={child.href} className={link}>
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          <div>
          <ul>
            {singles.map((item) => (
              <li key={item.label}>
                <Link href={item.href!} className="inline-block py-1 font-display text-xl text-white underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact#interest-form" className="inline-block py-1 font-display text-xl text-white underline-offset-4 hover:underline">
                {site.interestForm.label}
              </Link>
            </li>
          </ul>
            <Image
              src="/brand/delta-alpha-chapter-logo.png"
              alt="The Enchanting Delta Alpha Chapter logo, Est. 2005, The University of Georgia"
              width={2000}
              height={2000}
              sizes="13rem"
              quality={85}
              className="mt-6 h-auto w-48 lg:w-52"
            />
          </div>
        </nav>

        <p className="mt-14 text-sm">
          © {new Date().getFullYear()} {site.chapterName} of {site.organization}
        </p>
      </div>
    </footer>
  );
}
