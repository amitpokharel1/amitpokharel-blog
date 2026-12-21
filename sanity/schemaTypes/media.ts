import { defineType, defineField } from "sanity";
import { videoID } from "@/lib/video";
import defaults from "@/lib/gallery.json";
export const gallery = defineType({
  name: "gallery",
  title: "YouTube gallery",
  type: "document",
  fields: [
    defineField({
      name: "videos",
      type: "array",
      title: "Videos",
      description:
        "Drag to reorder. The first entry is featured. Clear the list and publish to hide this section.",
      initialValue: defaults.map((v, i) => ({
        ...v,
        _type: "clip",
        _key: "video" + i,
      })),
      of: [
        {
          type: "object",
          name: "clip",
          title: "Video",
          fields: [
            defineField({
              name: "publishedAt",
              title: "Upload date",
              type: "date",
              description:
                "The homepage shows dated videos first, newest first. Undated videos follow gallery order.",
            }),
            defineField({
              name: "title",
              type: "string",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "url",
              title: "YouTube link",
              type: "url",
              validation: (r) =>
                r
                  .required()
                  .custom((v) =>
                    v && videoID(v)
                      ? true
                      : "Paste the HTTPS link to an individual YouTube video.",
                  ),
            }),
          ],
          preview: { select: { title: "title", subtitle: "url" } },
        },
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "YouTube gallery" }) },
});
export const externalArticle = defineType({
  name: "externalArticle",
  title: "Published elsewhere",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "publisher",
      title: "Publication",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "url",
      title: "Original article link",
      type: "url",
      validation: (r) => r.required().uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "publishedAt",
      title: "Original publication date",
      type: "date",
    }),
  ],
  preview: { select: { title: "title", subtitle: "publisher" } },
});
