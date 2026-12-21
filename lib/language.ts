// Apply Nepali spacing to Devanagari in this bilingual portfolio.
export function contentLang(text?: string) {
  return /\p{Script=Devanagari}/u.test(text ?? "") ? "ne" : undefined;
}
