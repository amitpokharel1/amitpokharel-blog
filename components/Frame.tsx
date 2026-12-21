"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import type { Settings } from "@/sanity/lib/queries";

const legacy: Record<string, string> = {
  "#work": "/work",
  "#videos": "/videos",
  "#writing": "/blog",
  "#elsewhere": "/blog#elsewhere",
  "#about": "/about",
  "#contact": "/contact",
};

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
  const path = usePathname(),
    router = useRouter();
  const current = path.startsWith("/posts/") ? "/blog" : path;
  useEffect(() => {
    function redirect() {
      const route = legacy[location.hash];
      if (location.pathname === "/" && route) router.replace(route);
    }
    redirect();
    addEventListener("hashchange", redirect);
    return () => removeEventListener("hashchange", redirect);
  }, [router, path]);
  return (
    <header className="site-header">
      <div id="progress" aria-hidden />
      <Link
        href="/"
        className="mark"
        aria-label="Home"
        aria-current={current === "/" ? "page" : undefined}
      >
        {first[0]}
        {last[0]}
        <span>.</span>
      </Link>
      <nav aria-label="Main">
        {[
          ["/work", "Work"],
          ["/videos", "Videos"],
          ["/blog", "Writing"],
          ["/about", "About"],
        ]
          .filter(([url]) =>
            url === "/work" ? work : url === "/videos" ? videos : true,
          )
          .map(([url, label]) => (
            <Link
              key={url}
              href={url}
              aria-current={current === url ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
      </nav>
      <Link
        className="contact"
        href="/contact"
        aria-current={current === "/contact" ? "page" : undefined}
      >
        Contact ↗
      </Link>
    </header>
  );
}
export function Footer({ s }: { s: Settings }) {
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
    <footer className="end">
      <div id="socials">
        {!!socials.length && <div className="label">Find me online</div>}
        {socials.map(
          (v, i) =>
            v.url && (
              <a key={i} href={v.url} target="_blank" rel="noopener noreferrer">
                {v.platform || v.url} ↗
              </a>
            ),
        )}
      </div>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
