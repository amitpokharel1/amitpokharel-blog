import { Header, Footer } from "@/components/Frame";
import { Elsewhere } from "@/components/Elsewhere"; /* eslint-disable @next/next/no-img-element */
import { sanityFetch } from "@/sanity/lib/fetch";
import {
  SETTINGS_QUERY,
  PROJECTS_QUERY,
  TESTIMONIALS_QUERY,
  POSTS_QUERY,
  MEDIA_QUERY,
  type Settings,
  type Project,
  type Testimonial,
  type PostListItem,
  type Video,
  type Article,
} from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import { PortableText } from "@/components/PortableText";
import {
  Clock,
  Demo,
  Gallery,
  Portrait,
  Writing,
} from "@/components/Interactive";
import { videoID } from "@/lib/video";
import initialVideos from "@/lib/gallery.json";
import copy from "@/lib/copy.json";
import "./portfolio.css";

export default async function HomePage() {
  const [settings, projects, quotes, posts, media] = await Promise.all([
    sanityFetch<Settings>({ query: SETTINGS_QUERY }),
    sanityFetch<Project[]>({ query: PROJECTS_QUERY }),
    sanityFetch<Testimonial[]>({ query: TESTIMONIALS_QUERY }),
    sanityFetch<PostListItem[]>({ query: POSTS_QUERY }),
    sanityFetch<{ gallery: { videos?: Video[] } | null; articles: Article[] }>({
      query: MEDIA_QUERY,
    }),
  ]);
  const s = settings ?? {};
  const text = (key: keyof typeof copy) => s[key]?.trim() || copy[key];
  const videos = (
    media?.gallery ? (media.gallery.videos ?? []) : initialVideos
  ).filter((v) => v.title && videoID(v.url));
  const first = s.firstName || "Amit",
    last = s.lastName || "Pokharel";
  const work = !s.hideDemos || !!projects?.length;

  return (
    <div className="portfolio" id="top">
      <div id="progress" aria-hidden />
      <Header
        first={first}
        last={last}
        work={work}
        videos={videos.length > 0}
      />
      <main>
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
                <a className="button" href="#work">
                  Explore my work ↓
                </a>
              )}
              <a href="#writing">Read my blog ↗</a>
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
        {work && (
          <section id="work">
            <div className="label">01 / Work</div>
            <h2>{text("workHeading")}</h2>
            {!s.hideDemos && (
              <div className="columns">
                <Demo
                  script={text("prompterText")}
                  title={text("presentingTitle")}
                  description={text("presentingDescription")}
                  email={s.email}
                />
                <Demo
                  title={text("dataTitle")}
                  weekly={s.weekly}
                  description={text("dataDescription")}
                  email={s.email}
                />
              </div>
            )}
            {!!projects?.length && (
              <>
                <h3>Selected projects</h3>
                <div className="entries">
                  {projects.map((p) => (
                    <div key={p._id}>
                      {p.image && (
                        <img
                          loading="lazy"
                          src={urlFor(p.image).width(880).auto("format").url()}
                          alt={p.image.alt || p.title}
                        />
                      )}
                      <small>{p.category}</small>
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View project ↗
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>
        )}
        {!!quotes?.length && (
          <section>
            <h2>Testimonials</h2>
            <div className="entries">
              {quotes.map((q) => (
                <blockquote key={q._id}>
                  <p>“{q.quote}”</p>
                  {q.avatar && (
                    <img
                      style={{ width: 60, height: 60, borderRadius: "50%" }}
                      loading="lazy"
                      src={urlFor(q.avatar).size(120, 120).url()}
                      alt=""
                    />
                  )}
                  {q.name} · {q.role}
                </blockquote>
              ))}
            </div>
          </section>
        )}
        {videos.length > 0 && (
          <section id="videos">
            <div className="label">02 / YouTube</div>
            <h2>{text("videoHeading")}</h2>
            <Gallery videos={videos} />
          </section>
        )}
        <section id="writing">
          <div className="label">03 / Writing</div>
          <h2>{text("writingHeading")}</h2>
          <Writing posts={posts || []} />
          <Elsewhere items={media?.articles ?? []} />
        </section>
        <section id="about">
          <img
            src={
              s.aboutImage
                ? urlFor(s.aboutImage).width(900).auto("format").url()
                : "/portrait.webp"
            }
            alt={s.aboutImage?.alt || first + " " + last}
            loading="lazy"
          />
          <div>
            <div className="label">04 / About</div>
            <h2>
              {s.aboutHeading &&
              s.aboutHeading !== "Passionate. Smart-working. Creative."
                ? s.aboutHeading
                : "Behind the mic"}
            </h2>
            {s.aboutBody?.length ? (
              <PortableText value={s.aboutBody} />
            ) : (
              <p>
                I’m {first} {last}
                {s.location ? " from " + s.location : ""}. I work in presenting,
                IT and data analysis. This is where I share my work, videos and
                writing.
              </p>
            )}
            {!!s.yearsOfExperience && (
              <p>{s.yearsOfExperience} years of experience</p>
            )}
            {s.cvUrl && (
              <p>
                <a href={s.cvUrl}>View résumé ↗</a>
              </p>
            )}
            {(!s.onlyListedSocials || !!s.socials?.length) && (
              <a href="#socials">Social profiles ↓</a>
            )}
          </div>
        </section>
      </main>
      <Footer s={s} heading={text("contactHeading")} />
    </div>
  );
}
