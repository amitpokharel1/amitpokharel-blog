import { portfolio, pageInfo } from "@/lib/portfolio";
import { Gallery } from "@/components/Interactive";
export const metadata = pageInfo(
  "/videos",
  "Videos",
  "Watch videos from Amit Pokharel’s YouTube channel, including trips across Nepal.",
  "/jLqdGt_oMOc.jpg",
);
export default async function Videos() {
  const { text, videos } = await portfolio();
  return (
    <div className="portfolio">
      <section id="videos">
        <div className="label">Videos</div>
        <h1>{text("videoHeading")}</h1>
        {videos.length ? (
          <Gallery videos={videos} />
        ) : (
          <p>No videos published yet.</p>
        )}
      </section>
    </div>
  );
}
