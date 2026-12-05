import type { SectionId } from "./nav";

/**
 * Chapter splash titles, one per section (each is that section's h2).
 * `mono`: the title is code: IBM Plex Mono, lowercase, never uppercased.
 */
export type Chapter = { id: Exclude<SectionId, "hero">; numeral: string; title: string; mono?: boolean };

export const chapters: Chapter[] = [
  { id: "about", numeral: "I", title: "git init", mono: true },
  { id: "skills", numeral: "II", title: "The Stack" },
  { id: "projects", numeral: "III", title: "The Case Files" },
  { id: "experience", numeral: "IV", title: "Commit History" },
  { id: "education", numeral: "V", title: "The Source Code" },
  { id: "contact", numeral: "VI", title: "Open a Ticket" },
];

export const chapterFor = (id: Chapter["id"]) => {
  const c = chapters.find((x) => x.id === id);
  if (!c) throw new Error(`No chapter for section "${id}"`);
  return c;
};
