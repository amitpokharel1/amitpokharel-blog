# Portfolio review

Open [the homepage](http://localhost:3333/), [the blog](http://localhost:3333/blog) and [Sanity Studio](http://localhost:3333/studio/structure) on this computer. Use localhost in the browser because that origin is configured in Sanity.

**The local Studio uses the existing production dataset.** Signing in lets you inspect the new navigation. Changes made in the editor can autosave as drafts. Publishing, deleting or unpublishing documents can affect the existing public site. Review without editing to leave the dataset unchanged. This preview reads published documents, with approximately one minute of caching plus Sanity CDN propagation. It does not display draft edits.

## Editing after review

- **Site settings → Hero** controls the name, tagline, portrait and CV link.
- **Homepage & demos** controls section headings, work descriptions, teleprompter text, weekly registration counts for the 100-seat example and demo visibility. Blank text fields use the defaults shown as placeholders.
- **About** controls the heading, photo, rich text and experience. The original template heading displays as “Behind the mic” until replaced. Local portraits and introductory text fill missing fields.
- **Contact & social** controls email, location and social profiles. The clock uses Nepal time. Enable “Only show the links listed below” to disable the default YouTube and Instagram links.
- **YouTube gallery** starts with four videos. Paste individual HTTPS video links, edit titles and drag to reorder. Publish an empty list to hide the gallery. Removing the entire gallery document restores the starter list.
- **Published elsewhere** takes one document per article with a title, publication, HTTPS link and optional publication date. Links open the original article in a separate tab. No copies are imported.
- **Blog posts** uses the original slugs and rich text editor. Tags appear as filters. **Projects** and **Testimonials** appear when published.

## Running again

The local checkout has its own ignored .env.local with public project ID and dataset. A fresh checkout needs those settings from the existing deployment. No write token is needed. Use Node.js with npm, run npm ci, then npm run build and npm run start -- -H 127.0.0.1 -p 3333. The homepage and Studio are served together. Use the existing deployment process only after review. Do not push to a deployment branch just to preview.

## Multipage navigation

Use the AP initials to return home. Work (/work) includes the demos, projects and testimonials. Videos (/videos) contains the YouTube player. Writing (/blog) lists posts and external articles, with individual posts at /posts/[slug]. About (/about) contains the biography and résumé. Contact (/contact) uses the email and location fields. Social profiles appear in the shared footer. The old homepage section links redirect to their corresponding pages.

The section heading controls in Site settings now edit the corresponding page headings.

The homepage previews up to three items per section. Add upload dates in YouTube gallery for chronological order, or keep the newest undated videos at the top. Project dates default to creation time. The interactive demos appear until projects are published. The public site does not fetch the phone field.
