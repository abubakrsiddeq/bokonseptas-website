import type { ReactNode } from "react";
import guide from "@content/bth/guide.json";

// Texts of the user guide (/botrygthjemme/hvordan-bruke-appen/) live in content/bth/guide.json,
// one entry per language. <T k="..." /> prints both; CSS shows the active language.

type Lang = "no" | "en";
export type GuideKey = keyof typeof guide.no;
/** A phrase to emphasise: a dictionary key, or literal text per language */
type Phrase = GuideKey | Record<Lang, string>;

export const g = (lang: Lang, k: GuideKey): string => guide[lang][k] ?? guide.en[k] ?? k;

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function render(lang: Lang, k: GuideKey, bold: Phrase[], link?: string): ReactNode {
  const text = g(lang, k);
  const marks = bold.map((p) => (typeof p === "string" ? g(lang, p) : p[lang]));
  if (link) marks.push(link);
  if (!marks.length) return text;
  return text.split(new RegExp(`(${marks.map(escapeRe).join("|")})`)).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part === link)
      return (
        <a key={i} href={link} target="_blank" rel="noopener noreferrer">
          {part}
        </a>
      );
    return <strong key={i}>{part}</strong>;
  });
}

export function T({ k, bold = [], link }: { k: GuideKey; bold?: Phrase[]; link?: string }) {
  return (
    <>
      <span data-l="no">{render("no", k, bold, link)}</span>
      <span data-l="en">{render("en", k, bold, link)}</span>
    </>
  );
}
