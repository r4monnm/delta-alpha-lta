import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageHeader headline="Page *not found*">
        <p>The page may have moved. Use the menu above, or start again from the home page.</p>
      </PageHeader>
      <p className="pb-28 pt-4 text-center">
        <Link href="/" className="inline-block rounded-full bg-burgundy px-7 py-3.5 font-semibold text-white hover:bg-plum">
          Go to the home page
        </Link>
      </p>
    </>
  );
}
