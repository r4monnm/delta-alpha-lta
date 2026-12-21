import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import aboutPages from "@/data/about.json";

export const metadata: Metadata = {
  title: "About",
  description: "History, awards, scholarship and involvement of the Delta Alpha Chapter at the University of Georgia.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader headline="About the *Chapter*" />
      <ul className="wrap grid gap-x-8 gap-y-14 pb-28 pt-10 sm:grid-cols-2 lg:grid-cols-6">
        {aboutPages.map((page, i) => (
          <li key={page.href} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
            <Link href={page.href} className="group block">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-pearl/40">
                <Image src={page.photo} alt="" fill sizes="(min-width: 1024px) 38rem, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              </div>
              <h2 className="mt-4 text-3xl underline-offset-4 group-hover:underline">{page.label}</h2>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
