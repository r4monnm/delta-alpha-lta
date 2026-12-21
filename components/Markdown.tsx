import Image from "next/image";
import { marked, type Token, type Tokens } from "marked";
import { photoSize } from "@/lib/content";

function Photo({ image, paired }: { image: Tokens.Image; paired: boolean }) {
  const { width, height } = photoSize(image.href);
  return (
    <figure className="mx-auto w-full" style={{ maxWidth: width }}>
      <Image
        src={image.href}
        alt={image.text}
        width={width}
        height={height}
        sizes={paired ? "(min-width: 768px) 30rem, 100vw" : "(min-width: 1024px) 60rem, 100vw"}
        className="w-full rounded-2xl"
      />
      {image.title && <figcaption className="mt-3 text-center text-[0.95rem]">{image.title}</figcaption>}
    </figure>
  );
}

/** Turns a content file into page sections. Comments (including TODO notes) are never shown. */
export default function Markdown({ source }: { source: string }) {
  return marked.lexer(source).map((token: Token, i) => {
    if (token.type === "space" || token.type === "html") return null;
    const images =
      token.type === "paragraph"
        ? (token.tokens?.filter((t) => t.type === "image") as Tokens.Image[] | undefined)
        : undefined;
    if (images?.length) {
      return (
        <div key={i} className={`article-photos ${images.length > 1 ? "is-pair" : ""}`}>
          {images.map((image) => (
            <Photo key={image.href} image={image} paired={images.length > 1} />
          ))}
        </div>
      );
    }
    const html = marked.parser([token]);
    const kind = token.type === "blockquote" ? "article-quote" : "article-text";
    return <div key={i} className={kind} dangerouslySetInnerHTML={{ __html: html }} />;
  });
}
