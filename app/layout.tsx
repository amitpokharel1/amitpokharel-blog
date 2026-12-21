import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";

const SITE_NAME = "Amit Pokharel";
const SITE_DESCRIPTION =
  "Amit Pokharel — news anchor, presenter, and IT professional based in Kathmandu. Writing on media, technology, and security.";

export const metadata: Metadata = {
  metadataBase: new URL("https://amitpokharel.com"),
  title: {
    default: `${SITE_NAME} — Anchor, Presenter & IT Professional`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: `${SITE_NAME} — Anchor, Presenter & IT Professional`,
    description: SITE_DESCRIPTION,
    url: "https://amitpokharel.com",
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
