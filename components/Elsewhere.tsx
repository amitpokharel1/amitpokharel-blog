import { contentLang } from "@/lib/language";
import { ExternalImage } from "./ExternalImage";
import type { Article } from "@/sanity/lib/queries";
export function Elsewhere({ items }: { items: Article[] }) {
  const articles = items.filter((a) => a.url?.startsWith("https://"));
  return (
    <div id="elsewhere">
      <h3>Published elsewhere</h3>
      <div className="publications">
        {articles.map((a, i) => (
          <a key={i} href={a.url} target="_blank" rel="noopener noreferrer">
            <ExternalImage url={a.url} />
            <div className="story-copy">
              <small>{a.publisher}</small>
              <strong lang={contentLang(a.title)}>{a.title}</strong>
            </div>
            <span>↗</span>
          </a>
        ))}
        {!articles.length && <p>No external articles listed yet.</p>}
      </div>
    </div>
  );
}
