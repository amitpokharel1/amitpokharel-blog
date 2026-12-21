/* eslint-disable @next/next/no-img-element */
import { portfolio, pageInfo } from "@/lib/portfolio";
import { urlFor } from "@/sanity/lib/image";
import { PortableText } from "@/components/PortableText";
export const metadata = pageInfo(
  "/about",
  "About",
  "Learn about Amit Pokharel’s work in broadcasting, IT and data analysis.",
  "/portrait.webp",
);
export default async function About() {
  const { s, first, last } = await portfolio();
  return (
    <div className="portfolio">
      <section id="about">
        <img
          src={
            s.aboutImage
              ? urlFor(s.aboutImage).width(900).auto("format").url()
              : "/portrait.webp"
          }
          alt={s.aboutImage?.alt || first + " " + last}
          loading="eager"
        />
        <div>
          <div className="label">About</div>
          <h1>
            {s.aboutHeading &&
            s.aboutHeading !== "Passionate. Smart-working. Creative."
              ? s.aboutHeading
              : "Behind the mic"}
          </h1>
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
    </div>
  );
}
