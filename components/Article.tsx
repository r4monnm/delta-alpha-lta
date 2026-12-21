import type { Metadata } from "next";
import { readContent } from "@/lib/content";
import Markdown from "./Markdown";
import PageHeader from "./PageHeader";

export const about = { label: "About", href: "/about" };

export function contentMetadata(file: string): Metadata {
  const { data } = readContent(file);
  return { title: data.headline.replaceAll("*", ""), description: data.description };
}

export default function Article({ file }: { file: string }) {
  const { data, body } = readContent(file);
  return (
    <>
      <PageHeader headline={data.headline} parent={about} />
      <article className="article wrap pb-24 pt-8 md:pb-32 md:pt-12">
        <Markdown source={body} />
      </article>
    </>
  );
}
