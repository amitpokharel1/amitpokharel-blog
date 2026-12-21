import { videoID } from "@/lib/video";
import { portfolio, pageInfo } from "@/lib/portfolio";
import { Gallery } from "@/components/Interactive";
export const metadata = pageInfo(
  "/videos",
  "Videos",
  "Watch videos from Amit Pokharel’s YouTube channel, including trips across Nepal.",
  "/jLqdGt_oMOc.jpg",
);
export default async function Videos({
  searchParams,
}: {
  searchParams: Promise<{ v?: string }>;
}) {
  const [{ text, videos }, { v }] = await Promise.all([
    portfolio(),
    searchParams,
  ]);
  const initialIndex = Math.max(
    0,
    videos.findIndex((item) => videoID(item.url) === v),
  );
  return (
    <div className="portfolio">
      <section id="videos">
        <div className="label">Videos</div>
        <h1>{text("videoHeading")}</h1>
        {videos.length ? (
          <Gallery
            key={initialIndex}
            initialIndex={initialIndex}
            videos={videos}
          />
        ) : (
          <p>No videos published yet.</p>
        )}
      </section>
    </div>
  );
}
