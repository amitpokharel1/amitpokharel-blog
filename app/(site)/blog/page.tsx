import { urlFor } from "@/sanity/lib/image";
import { portfolio, pageInfo } from "@/lib/portfolio";
import { Writing } from "@/components/Interactive";
import { Elsewhere } from "@/components/Elsewhere";
import { sanityFetch } from "@/sanity/lib/fetch";
import { POSTS_QUERY, type PostListItem } from "@/sanity/lib/queries";
export const metadata = pageInfo(
  "/blog",
  "Writing",
  "Read Amit Pokharel’s blog and articles published elsewhere.",
  "/portrait.webp",
);
export default async function Blog() {
  const [{ text, articles }, posts] = await Promise.all([
    portfolio(),
    sanityFetch<PostListItem[]>({ query: POSTS_QUERY }),
  ]);
  return (
    <div className="portfolio">
      <section id="writing">
        <div className="label">Writing</div>
        <h1>{text("writingHeading")}</h1>
        <Writing
          posts={(posts ?? []).map((p) => ({
            ...p,
            cover: p.mainImage
              ? urlFor(p.mainImage).width(1200).auto("format").url()
              : undefined,
          }))}
        />
        <Elsewhere items={articles} />
      </section>
    </div>
  );
}
