import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import VideoEmbed from "@/components/VideoEmbed";
import groups from "@/data/videos.json";

export const metadata: Metadata = {
  title: "Videos",
  description: "Salutes and strolls performed by the Delta Alpha Chapter of Lambda Theta Alpha Latin Sorority, Inc.",
};

export default function VideosPage() {
  return (
    <>
      <PageHeader headline="*Videos*">
        <p>The Enchanting Delta Alpha Chapter</p>
      </PageHeader>
      <div className="wrap space-y-24 pb-28 pt-10">
        {groups.map((group) => (
          <section key={group.group}>
            <h2 className="title">{group.group}</h2>
            <p className="mt-2 font-display text-2xl italic text-burgundy">“{group.tagline}”</p>
            <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
              {group.videos.map((video) => (
                <li key={video.id}>
                  <VideoEmbed {...video} />
                  <h3 className="mt-4 text-2xl">{video.title}</h3>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
