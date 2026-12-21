import { contentLang } from "@/lib/language";
import { ExternalImage } from "./ExternalImage"; /* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { portfolio } from "@/lib/portfolio";
import { videoID, thumbnail } from "@/lib/video";
import { formatDate } from "@/lib/date";
import { sanityFetch } from "@/sanity/lib/fetch";
import {
  RECENT_POSTS_QUERY,
  RECENT_PROJECTS_QUERY,
  type LatestWriting,
  type Project,
} from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";

function Shelf({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <section className="latest" aria-label={title}>
      <div className="shelf-head">
        <h2>{title}</h2>
        <Link
          className="more"
          href={href}
          aria-label={"View All " + title.replace("Latest ", "")}
        >
          View All <span aria-hidden>→</span>
        </Link>
      </div>
      {children}
    </section>
  );
}

export default async function Highlights() {
  const [{ videos, s, work, text }, posts, projects] = await Promise.all([
    portfolio(),
    sanityFetch<LatestWriting[]>({ query: RECENT_POSTS_QUERY }),
    sanityFetch<Project[]>({ query: RECENT_PROJECTS_QUERY }),
  ]);
  const latest = [...videos]
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""))
    .slice(0, 3);
  return (
    <>
      {!!latest.length && (
        <Shelf title="Latest Videos" href="/videos">
          <div className="teasers">
            {latest.map((v) => (
              <Link
                className="teaser"
                key={v.url}
                href={"/videos?v=" + videoID(v.url)}
              >
                <div className="cover">
                  <img src={thumbnail(v.url)} alt="" loading="lazy" />
                  <span aria-hidden>▶</span>
                </div>
                <h3 lang={contentLang(v.title)}>{v.title}</h3>
              </Link>
            ))}
          </div>
        </Shelf>
      )}
      <Shelf title="Latest Blog Posts" href="/blog">
        {posts?.length ? (
          <div className="teasers">
            {posts.map((p) =>
              p._type === "externalArticle" ? (
                <a
                  key={p._id}
                  className={
                    posts.length === 1
                      ? "teaser offsite solo"
                      : "teaser offsite"
                  }
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalImage url={p.url} />
                  <div className="story-copy">
                    <small>Published elsewhere</small>
                    <h3 lang={contentLang(p.title)}>
                      {p.title} <span aria-hidden="true">↗</span>
                    </h3>
                    <p>
                      {p.publisher}
                      {p.publishedAt && (
                        <>
                          {" "}
                          ·{" "}
                          <time dateTime={p.publishedAt}>
                            {formatDate(p.publishedAt + "T00:00:00")}
                          </time>
                        </>
                      )}
                    </p>
                  </div>
                </a>
              ) : (
                <Link key={p._id} className="teaser" href={"/posts/" + p.slug}>
                  {p.mainImage && (
                    <div className="cover">
                      <img
                        src={urlFor(p.mainImage)
                          .width(800)
                          .auto("format")
                          .url()}
                        alt={p.mainImage.alt || ""}
                        loading="lazy"
                      />
                    </div>
                  )}
                  {p.publishedAt && <small>{formatDate(p.publishedAt)}</small>}
                  <h3 lang={contentLang(p.title)}>{p.title}</h3>
                  {p.excerpt && (
                    <p lang={contentLang(p.excerpt)}>{p.excerpt}</p>
                  )}
                </Link>
              ),
            )}
          </div>
        ) : (
          <p>
            {posts
              ? "No blog posts published yet."
              : "Blog posts are temporarily unavailable."}
          </p>
        )}
      </Shelf>
      {work && (
        <Shelf title="Latest Projects" href="/work">
          {projects?.length ? (
            <div className="teasers">
              {projects.map((p) => (
                <Link
                  key={p._id}
                  className="teaser"
                  href={"/work#project-" + p._id}
                >
                  {p.image && (
                    <div className="cover">
                      <img
                        src={urlFor(p.image).width(800).auto("format").url()}
                        alt={p.image.alt || ""}
                        loading="lazy"
                      />
                    </div>
                  )}
                  {p.category && <small>{p.category}</small>}
                  <h3 lang={contentLang(p.title)}>{p.title}</h3>
                  {p.description && (
                    <p lang={contentLang(p.description)}>{p.description}</p>
                  )}
                </Link>
              ))}
            </div>
          ) : !s.hideDemos ? (
            <div className="teasers samples">
              {[
                {
                  id: "teleprompter",
                  icon: "/mic.svg",
                  title: "Practice with the teleprompter",
                  label: text("presentingTitle"),
                },
                {
                  id: "data-demo",
                  icon: "/graph.svg",
                  title: "Explore the registration chart",
                  label: text("dataTitle"),
                },
              ].map((d) => (
                <Link className="teaser" key={d.id} href={"/work#" + d.id}>
                  <div className="cover">
                    <img loading="lazy" alt="" src={d.icon} />
                  </div>
                  <small>Interactive demo</small>
                  <h3>{d.title}</h3>
                  <p>{d.label}</p>
                </Link>
              ))}
            </div>
          ) : (
            <p>No projects published yet.</p>
          )}
        </Shelf>
      )}
    </>
  );
}
