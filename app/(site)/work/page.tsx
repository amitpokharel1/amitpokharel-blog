/* eslint-disable @next/next/no-img-element */
import { contentLang } from "@/lib/language";
import { portfolio, pageInfo } from "@/lib/portfolio";
import { urlFor } from "@/sanity/lib/image";
import { Demo } from "@/components/Interactive";
import { sanityFetch } from "@/sanity/lib/fetch";
import {
  PROJECTS_QUERY,
  TESTIMONIALS_QUERY,
  type Project,
  type Testimonial,
} from "@/sanity/lib/queries";
export const metadata = pageInfo(
  "/work",
  "Work",
  "Explore Amit Pokharel’s presenting and data projects and try the teleprompter and chart demos.",
);
export default async function Work() {
  const [{ s, text, work }, projects, quotes] = await Promise.all([
    portfolio(),
    sanityFetch<Project[]>({ query: PROJECTS_QUERY }),
    sanityFetch<Testimonial[]>({ query: TESTIMONIALS_QUERY }),
  ]);
  return (
    <div className="portfolio">
      <section id="work">
        <div className="label">Work</div>
        <h1>{text("workHeading")}</h1>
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
                <div key={p._id} id={"project-" + p._id}>
                  {p.image && (
                    <img
                      loading="lazy"
                      src={urlFor(p.image).width(880).auto("format").url()}
                      alt={p.image.alt || p.title}
                    />
                  )}
                  <small>{p.category}</small>
                  <h3 lang={contentLang(p.title)}>{p.title}</h3>
                  <p lang={contentLang(p.description)}>{p.description}</p>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      View project ↗
                    </a>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
        {!work && <p>No work published yet.</p>}
      </section>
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
    </div>
  );
}
