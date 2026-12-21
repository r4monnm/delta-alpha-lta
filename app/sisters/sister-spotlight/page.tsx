import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import spotlights from "@/data/spotlights.json";
import { inline, photoSize } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sister Spotlight",
  description: "Profiles of Delta Alpha sisters and their achievements.",
};

export default function SpotlightPage() {
  return (
    <>
      <PageHeader headline="Sister *Spotlight*" parent={{ label: "Sisters", href: "/sisters" }} />
      <ul className="wrap max-w-[64rem] pb-24 pt-6">
        {spotlights.map((s) => {
          const { width, height } = photoSize(s.photo);
          return (
            <li key={s.month} className="grid gap-6 border-b border-pearl py-12 md:grid-cols-[14rem_1fr] md:gap-14">
              <Image src={s.photo} alt={s.name} width={width} height={height} sizes="14rem" className="h-auto w-full rounded-2xl" style={{ maxWidth: Math.min(width, 224) }} />
              <div>
                <h2 className="text-3xl md:text-4xl">{s.name}</h2>
                <p className="mt-2 font-medium text-burgundy">{s.month}</p>
                <p className="prose mt-4" dangerouslySetInnerHTML={{ __html: inline(s.text) }} />
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
