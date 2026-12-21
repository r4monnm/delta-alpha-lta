import Image from "next/image";
import type { Sister } from "@/lib/content";

export default function SisterCard({ sister }: { sister: Sister }) {
  const details = (
    [
      ["Major", sister.major],
      ["Minor", sister.minor],
      ["Certificate", sister.certificate],
      ["Post grad", sister.postGrad],
      ["Ethnicity", sister.ethnicity],
    ] as const
  ).filter(([, value]) => value && value !== "N/A");

  return (
    <li>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-pearl/40">
        {sister.photo ? (
          <Image src={sister.photo} alt={sister.name} fill sizes="(min-width: 1024px) 19rem, (min-width: 640px) 32vw, 48vw" className="object-cover" style={{ objectPosition: sister.focus ?? "50% 25%" }} />
        ) : (
          <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
            <span className="pearl size-24 rounded-full" />
          </span>
        )}
      </div>
      {sister.number !== null && <p className="mt-4 font-medium text-burgundy">#{sister.number}</p>}
      <h2 className={`text-[1.4rem] leading-tight md:text-[1.7rem] ${sister.number === null ? "mt-4" : "mt-0.5"}`}>
        {sister.name} {sister.letter && <em className="whitespace-nowrap">“{sister.letter}”</em>}
      </h2>
      {sister.notes?.map((note) => (
        <p key={note} className="mt-1 text-[0.95rem] leading-snug">
          {note}
        </p>
      ))}
      <dl className="mt-3 space-y-2 text-[0.95rem] leading-snug">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt className="inline font-semibold text-burgundy">{label}: </dt>
            <dd className="inline">{value}</dd>
          </div>
        ))}
      </dl>
    </li>
  );
}
