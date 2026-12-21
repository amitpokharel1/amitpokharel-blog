import type copy from "@/lib/copy.json";
import { defineQuery } from "next-sanity";
import type { PortableTextBlock } from "@portabletext/react";
import type { SanityImageSource } from "@sanity/image-url";

/* ---------------- Posts ---------------- */

export const POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    _id, title, "slug": slug.current, excerpt, publishedAt, tags, mainImage
  }
`);

export const RECENT_POSTS_QUERY = defineQuery(`
  *[(_type == "post" && defined(slug.current)) ||
    (_type == "externalArticle" && string::startsWith(url, "https://"))]
  | order(coalesce(publishedAt, _createdAt) desc, _createdAt desc, _id asc)[0...3] {
    _id, _type, title, publishedAt,
    _type == "post" => { "slug": slug.current, excerpt, mainImage },
    _type == "externalArticle" => { publisher, url }
  }
`);

export const POST_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0] {
    _id, title, "slug": slug.current, excerpt, publishedAt, tags, mainImage, body
  }
`);

export const SLUGS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)]{ "slug": slug.current }
`);

/* ---------------- Projects ---------------- */

export const RECENT_PROJECTS_QUERY = defineQuery(
  `*[_type == "project"] | order(coalesce(publishedAt,_createdAt) desc,_createdAt desc)[0...3]{_id,title,category,image,description}`,
);

export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project"] | order(order asc, _createdAt desc) {
    _id, title, category, image, description, url
  }
`);

/* ---------------- Testimonials ---------------- */

export const TESTIMONIALS_QUERY = defineQuery(`
  *[_type == "testimonial"] | order(_createdAt desc) {
    _id, quote, name, role, avatar
  }
`);

/* ---------------- Settings ---------------- */

export const SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings"][0] {
    firstName, lastName, tagline, heroImage, cvUrl,
    aboutHeading, aboutBody, aboutImage, yearsOfExperience,
    email, location, socials, onlyListedSocials, hideDemos, weekly,
    workHeading, presentingTitle, presentingDescription, prompterText, dataTitle, dataDescription, videoHeading, writingHeading, contactHeading
  }
`);

/* ---------------- Types ---------------- */

type SanityImage = SanityImageSource & { alt?: string };

export type PostListItem = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  tags?: string[];
  mainImage?: SanityImage;
};

export type Post = PostListItem & {
  body?: PortableTextBlock[];
};

export type Project = {
  _id: string;
  title: string;
  category?: string;
  image: SanityImage;
  description?: string;
  url?: string;
};

export type Testimonial = {
  _id: string;
  quote: string;
  name: string;
  role?: string;
  avatar?: SanityImage;
};

export type Social = { platform?: string; url?: string };

export type Settings = Partial<Record<keyof typeof copy, string>> & {
  weekly?: number[];
  hideDemos?: boolean;
  onlyListedSocials?: boolean;
  firstName?: string;
  lastName?: string;
  tagline?: string;
  heroImage?: SanityImage;
  cvUrl?: string;
  aboutHeading?: string;
  aboutBody?: PortableTextBlock[];
  aboutImage?: SanityImage;
  yearsOfExperience?: number;
  email?: string;
  location?: string;
  socials?: Social[];
};

export type Video = { title: string; url: string; publishedAt?: string };
export type Article = Video & { publisher: string; publishedAt?: string };
export type LatestWriting =
  | (PostListItem & { _type: "post" })
  | (Article & { _type: "externalArticle"; _id: string });

export const MEDIA_QUERY = defineQuery(`{
 "gallery": *[_id=="gallery"][0]{videos[]{title,url,publishedAt}},
 "articles": *[_type=="externalArticle" && defined(url)] | order(publishedAt desc,_createdAt desc){title,url,publisher,publishedAt}
}`);
