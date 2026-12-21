import { articleImage } from "@/lib/articleImage";
import { ArticleCover } from "./ArticleCover";
export async function ExternalImage({ url }: { url: string }) {
  const src = await articleImage(url);
  return src ? <ArticleCover key={src} src={src} /> : null;
}
