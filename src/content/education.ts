export const educationHead = { eyebrow: "§ V · Education", title: { before: "The ", em: "Credentials", after: "" } };

export type Credential = {
  no: string;
  stamp: { place: string; year: string };
  title: string;
  honours: string;
  institution: string;
  summary: string;
  meta: { label: string; value: string }[];
  /** the awarding body's own verification page; no URL → no button */
  verifyUrl?: string;
  /** accessible name for the verify link */
  verifyLabel?: string;
};

export const credentials: Credential[] = [
  {
    no: "Credential 01",
    stamp: { place: "England, UK", year: "2025" },
    title: "B.Sc. (Hons) Computer System Engineering",
    honours: "First Class Honours",
    institution: "University of Sunderland",
    summary: "Computer systems engineering degree covering software engineering, databases, algorithms and web systems.",
    meta: [
      { label: "Level", value: "Bachelor's (Hons)\u00a0· First Class" },
      { label: "Completed", value: "2025" },
    ],
    verifyUrl: "https://dcweb-verify.sunderland.ac.uk/?reference=60672413-01-XEQI",
    verifyLabel: "Verify degree on the University of Sunderland website (opens in a new tab)",
  },
  {
    no: "Credential 02",
    stamp: { place: "Yangon, Myanmar", year: "2024" },
    title: "Pearson BTEC Level 5 HND in Computing",
    honours: "12 Distinctions",
    institution: "GUSTO University",
    summary: "Computing diploma covering programming, databases, security, cloud and web development.",
    meta: [
      { label: "Level", value: "Pearson BTEC Level 5 · HND" },
      { label: "Completed", value: "May 2024" },
    ],
  },
];

export const certificates = {
  title: "Supplementary certificates",
  rows: [
    { issuer: "Meta", detail: "Front-End Developer · Coursera" },
    { issuer: "freeCodeCamp", detail: "JavaScript Algorithms and Data Structures" },
    { issuer: "AWS Academy", detail: "Graduate · Cloud Foundations" },
  ],
} as const;
