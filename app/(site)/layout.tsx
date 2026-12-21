import { sanityFetch } from "@/sanity/lib/fetch";
import { SETTINGS_QUERY, type Settings } from "@/sanity/lib/queries";
import { Header, Footer } from "@/components/Frame";
import copy from "@/lib/copy.json";
import "../portfolio.css";
export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings =
    (await sanityFetch<Settings>({ query: SETTINGS_QUERY })) ?? {};
  const visible = await sanityFetch<{ work: boolean; videos: boolean }>({
    query:
      '{"work":count(*[_type=="project"])>0,"videos": !defined(*[_id=="gallery"][0]._id) || count(*[_id=="gallery"][0].videos)>0}',
  });
  return (
    <>
      <div className="portfolio" id="top">
        <Header
          first={settings.firstName || "Amit"}
          last={settings.lastName || "Pokharel"}
          work={!settings.hideDemos || !!visible?.work}
          videos={visible?.videos ?? true}
        />
      </div>
      <main className="reading">{children}</main>
      <div className="portfolio">
        <Footer
          s={settings}
          heading={settings.contactHeading || copy.contactHeading}
        />
      </div>
    </>
  );
}
