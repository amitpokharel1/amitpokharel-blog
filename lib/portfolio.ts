import { cache } from "react";
import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/lib/fetch";
import {
  SETTINGS_QUERY,
  MEDIA_QUERY,
  type Settings,
  type Article,
  type Video,
} from "@/sanity/lib/queries";
import copy from "./copy.json";
import initialVideos from "./gallery.json";
import { videoID } from "./video";

export const portfolio = cache(async () => {
  const [settings, media, workCount] = await Promise.all([
    sanityFetch<Settings>({ query: SETTINGS_QUERY }),
    sanityFetch<{ gallery: { videos?: Video[] } | null; articles: Article[] }>({
      query: MEDIA_QUERY,
    }),
    sanityFetch<number>({
      query: 'count(*[_type in ["project","testimonial"]])',
    }),
  ]);
  const s = settings ?? {};
  const videos:Video[] = (
    media?.gallery ? (media.gallery.videos ?? []) : initialVideos
  ).filter((v) => v.title && videoID(v.url));
  return {
    s,
    first: s.firstName || "Amit",
    last: s.lastName || "Pokharel",
    work: !s.hideDemos || !!workCount,
    videos,
    articles: media?.articles ?? [],
    text: (key: keyof typeof copy) => s[key]?.trim() || copy[key],
  };
});

export function pageInfo(
  path: string,
  title: string,
  description: string,
  image = "/amit.webp",
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      images: [image],
      type: "website",
    },
  };
}
