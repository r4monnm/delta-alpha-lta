import Article, { contentMetadata } from "@/components/Article";

export const metadata = contentMetadata("our-involvement");

export default function Page() {
  return <Article file="our-involvement" />;
}
