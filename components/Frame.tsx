import Link from "next/link";
import { CopyEmail } from "./Interactive";
import type { Settings } from "@/sanity/lib/queries";
export function Header({
  first,
  last,
  work,
  videos,
}: {
  first: string;
  last: string;
  work: boolean;
  videos: boolean;
}) {
  return (
    <header>
      <Link className="mark" href="/#top" aria-label="Home">
        {first[0]}
        {last[0]}
        <span>.</span>
      </Link>
      <nav>
        {work && <Link href="/#work">Work</Link>}
        {videos && <Link href="/#videos">Videos</Link>}
        <Link href="/#writing">Writing</Link>
        <Link href="/#about">About</Link>
      </nav>
      <Link className="contact" href="/#contact">
        Contact ↗
      </Link>
    </header>
  );
}
export function Footer({ s, heading }: { s: Settings; heading: string }) {
  const socials = [...(s.socials ?? [])];
  if (!s.onlyListedSocials) {
    for (const [platform, url] of [
      ["YouTube", "https://www.youtube.com/@AmitPokharel"],
      ["Instagram", "https://www.instagram.com/theamitpokharel/"],
    ]) {
      if (!socials.some((x) => x.platform === platform))
        socials.push({ platform, url });
    }
  }
  return (
    <footer id="contact">
      <div className="label">05 / Contact</div>
      <h2>
        {heading}
        <span>.</span>
      </h2>
      {s.email && (
        <>
          <a href={"mailto:" + s.email}>{s.email} ↗</a>{" "}
          <CopyEmail email={s.email} />
        </>
      )}
      {s.phone && (
        <p>
          <a href={"tel:" + s.phone.replace(/[^+0-9]/g, "")}>{s.phone}</a>
        </p>
      )}
      <div className="end">
        <div id="socials">
          {!!socials.length && <div className="label">Find me online</div>}
          {socials.map(
            (v, i) =>
              v.url && (
                <a
                  key={i}
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {v.platform || v.url} ↗
                </a>
              ),
          )}
        </div>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
