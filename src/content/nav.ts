export const sections = [
  { id: "hero", label: "Hero" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/** Route-map stops on the 140×454 paper (viewBox units). */
export const routeStops: ReadonlyArray<readonly [number, number]> = [
  [30, 78], [46, 132], [24, 186], [42, 240], [28, 294], [48, 348], [32, 402],
];

export const ROUTE_PATH =
  "M30 78 C30 105.0 46 105.0 46 132 C46 159.0 24 159.0 24 186 C24 213.0 42 213.0 42 240 C42 267.0 28 267.0 28 294 C28 321.0 48 321.0 48 348 C48 375.0 32 375.0 32 402";

/**
 * Chapters I–VI, one per section — the single source for the chapter splash titles (each section's h2),
 * the desktop links and the phone LiftNav floors.
 * `mono`: the title is code: IBM Plex Mono, lowercase, never uppercased.
 */
export type ChapterId = Exclude<SectionId, "hero">;
export type Chapter = {
  id: ChapterId;
  n: string;
  title: string;
  label: string;
  href: `#${ChapterId}`;
  mono?: boolean;
};

export const chapters = [
  { id: "about", n: "I", title: "git init", label: "About", href: "#about", mono: true },
  { id: "skills", n: "II", title: "The Stack", label: "Skills", href: "#skills" },
  { id: "projects", n: "III", title: "The Case Files", label: "Projects", href: "#projects" },
  { id: "experience", n: "IV", title: "Commit History", label: "Experience", href: "#experience" },
  { id: "education", n: "V", title: "The Source Code", label: "Education", href: "#education" },
  { id: "contact", n: "VI", title: "Open a Ticket", label: "Contact", href: "#contact" },
] as const satisfies readonly Chapter[];

export const chapterFor = (id: ChapterId): Chapter => {
  const c = chapters.find((x) => x.id === id);
  if (!c) throw new Error(`No chapter for section "${id}"`);
  return c;
};
