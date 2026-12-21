import Article, { contentMetadata } from "@/components/Article";

export const metadata = contentMetadata("national-history");

export default function Page() {
  return <Article file="national-history" />;
}
