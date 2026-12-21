import { portfolio, pageInfo } from "@/lib/portfolio";
import { CopyEmail } from "@/components/Interactive";
export const metadata = pageInfo(
  "/contact",
  "Contact",
  "Contact Amit Pokharel for presenting, interviews, technical projects and collaborations.",
);
export default async function Contact() {
  const { s, text } = await portfolio();
  return (
    <div className="portfolio">
      <section id="contact">
        <div className="label">Contact</div>
        <h1>
          {text("contactHeading")}
          <span>.</span>
        </h1>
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
        {s.location && <p>{s.location}</p>}
      </section>
    </div>
  );
}
