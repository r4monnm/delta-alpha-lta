import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import PageHeader from "@/components/PageHeader";
import data from "@/data/galleries.json";
import { photoSize, site } from "@/lib/content";

type Props = { params: Promise<{ gallery: string }> };
type GalleryData = { title: string; headline: string; photos: { src: string; alt: string }[] };

const galleries = data as Record<string, GalleryData>;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(galleries).map((gallery) => ({ gallery }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const gallery = galleries[(await params).gallery];
  if (!gallery) return {};
  return { title: `${gallery.title} Photos`, description: `${gallery.title} photos from the ${site.chapterName} at the ${site.university}.` };
}

export default async function GalleryPage({ params }: Props) {
  const gallery = galleries[(await params).gallery];
  if (!gallery) notFound();
  return (
    <>
      <PageHeader headline={gallery.headline} />
      <Gallery title={gallery.title} photos={gallery.photos.map((p) => ({ ...p, ...photoSize(p.src) }))} />
    </>
  );
}
