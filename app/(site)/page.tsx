import Highlights from "@/components/Highlights";
import { portfolio, pageInfo } from "@/lib/portfolio";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";
import { Clock, Portrait } from "@/components/Interactive";
export const metadata = pageInfo(
  "/",
  "Anchor, Presenter & Data Analyst",
  "Meet Amit Pokharel, a presenter and IT professional in Kathmandu. Explore his work, videos and writing.",
);
export default async function Home() {
  const { first, last, s, work } = await portfolio();
  return (
    <div className="portfolio">
      <section className="hero">
        <div className="intro">
          <div className="label">
            <i />
            {s.location}
            <Clock />
          </div>
          <h1>
            {first}
            <br />
            {last}
            <span>.</span>
          </h1>
          <p>{s.tagline}</p>
          <div className="actions">
            {work && (
              <Link className="button" href="/work">
                Explore my work →
              </Link>
            )}
            <Link href="/blog">Read my blog →</Link>
          </div>
        </div>
        <Portrait
          src={
            s.heroImage
              ? urlFor(s.heroImage).width(1080).format("webp").url()
              : "/amit.webp"
          }
          alt={s.heroImage?.alt || first + " " + last}
        />
      </section>
      <Highlights />
    </div>
  );
}
