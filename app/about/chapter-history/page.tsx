import Article, { contentMetadata } from "@/components/Article";

export const metadata = contentMetadata("chapter-history");

export default function Page() {
  return <Article file="chapter-history" />;
}
