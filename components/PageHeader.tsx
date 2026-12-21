import Link from "next/link";
import Emphasis from "./Emphasis";
import PearlStrand from "./PearlStrand";

type Props = {
  headline: string;
  parent?: { label: string; href: string };
  children?: React.ReactNode;
};

export default function PageHeader({ headline, parent, children }: Props) {
  return (
    <header>
      <div className="wrap pb-4 pt-14 text-center md:pt-24">
        {parent && (
          <Link href={parent.href} className="mb-5 inline-block font-medium text-burgundy underline underline-offset-4 hover:no-underline">
            {parent.label}
          </Link>
        )}
        <h1 className="mx-auto max-w-[16ch] text-[clamp(3rem,7.6vw,6.5rem)] leading-[0.98]">
          <Emphasis text={headline} />
        </h1>
        {children && <div className="prose mx-auto mt-6 max-w-[38rem] text-lg">{children}</div>}
      </div>
      <PearlStrand />
    </header>
  );
}
