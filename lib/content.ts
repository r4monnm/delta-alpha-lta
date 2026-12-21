import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { imageSize } from "image-size";
import { marked } from "marked";
import linesData from "@/data/lines.json";
import siteData from "@/data/site.json";

export type Sister = {
  number: number | null;
  name: string;
  letter: string | null;
  major: string | null;
  minor: string | null;
  certificate: string | null;
  postGrad: string | null;
  ethnicity: string | null;
  photo: string | null;
  /** Which part of the photo stays in view when it is cropped, such as "50% 25%". */
  focus?: string;
  notes?: string[];
};

export type Line = {
  slug: string;
  kind: "founding" | "line" | "bonus";
  number: number | null;
  name: string | null;
  date: string | null;
  semester: string | null;
  published: boolean;
  photo: string | null;
  /** Optional closer crop for the home page timeline. */
  homePhoto?: string;
  sisters: Sister[];
};

export const site = siteData;

/** A line shows on the site only when it is marked published and has a name and at least one sister. */
export const lines = (linesData as Line[]).filter(
  (line) => line.published && line.name && line.sisters.length > 0,
);

export function lineLabel(line: Line) {
  if (line.kind === "founding") return "Founding Line";
  if (line.kind === "line") return `Line ${line.number}`;
  return "Bonus Sisters";
}

export type NavLink = { label: string; detail?: string; href: string };
export type NavItem = { label: string; href?: string; overview?: string; children?: NavLink[] };

export const nav: NavItem[] = site.nav.map((item) => {
  if (!("childrenFrom" in item)) return item as NavItem;
  return {
    label: item.label,
    overview: item.overview,
    children: lines.map((line) => ({
      label: lineLabel(line),
      detail: line.kind === "bonus" ? undefined : (line.name ?? undefined),
      href: `/sisters/${line.slug}`,
    })),
  };
});

export function readContent(file: string) {
  const raw = fs.readFileSync(path.join(process.cwd(), "content", `${file}.md`), "utf8");
  const { data, content } = matter(raw);
  return { data: data as Record<string, string>, body: content, html: marked.parse(content, { async: false }) };
}

/** Inline markdown (bold, italics, links) for short pieces of text in the data files. */
export function inline(text: string) {
  return marked.parseInline(text, { async: false });
}

export function getLine(slug: string) {
  return lines.find((line) => line.slug === slug);
}

/** Real pixel size of a photo in /public, so pages never stretch a small photo. */
export function photoSize(src: string) {
  const { width, height, orientation } = imageSize(fs.readFileSync(path.join(process.cwd(), "public", src)));
  return orientation && orientation >= 5 ? { width: height, height: width } : { width, height };
}
