import { Header, Footer } from "@/components/Frame";
import { portfolio } from "@/lib/portfolio";
import "../portfolio.css";
import "../pages.css";
export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { first, last, s, work, videos } = await portfolio();
  return (
    <>
      <div className="portfolio" id="top">
        <Header
          first={first}
          last={last}
          work={work}
          videos={!!videos.length}
        />
      </div>
      <main className="reading">{children}</main>
      <div className="portfolio">
        <Footer s={s} />
      </div>
    </>
  );
}
