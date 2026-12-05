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

export type Certificate = {
  issuer: string;
  detail: string;
  /** public verification page for the certificate */
  verifyUrl: string;
  /** where the certificate is verified (named in verifyLabel; not shown on the page) */
  verifySource: string;
  /** accessible name for the verify link */
  verifyLabel: string;
};

export const certificates: { title: string; rows: Certificate[] } = {
  title: "Supplementary certificates",
  rows: [
    {
      issuer: "Meta",
      detail: "Front-End Developer · Coursera",
      verifyUrl: "https://www.credly.com/badges/a940966b-3dc8-46f3-a356-573eedd0f732/public_url",
      verifySource: "Credly",
      verifyLabel: "Verify Meta Front-End Developer certificate on Credly (opens in a new tab)",
    },
    {
      issuer: "freeCodeCamp",
      detail: "JavaScript Algorithms and Data Structures",
      verifyUrl:
        "https://www.freecodecamp.org/certification/fcc7620a0a4-5d23-43ee-ae8d-eb3082e58fa9/javascript-algorithms-and-data-structures",
      verifySource: "freeCodeCamp",
      verifyLabel: "Verify freeCodeCamp JavaScript Algorithms and Data Structures certificate on freeCodeCamp (opens in a new tab)",
    },
    {
      issuer: "AWS Academy",
      detail: "Graduate · Cloud Foundations",
      verifyUrl: "https://www.credly.com/badges/adc6b6c1-8a68-4b01-bd57-34dd56286335/public_url",
      verifySource: "Credly",
      verifyLabel: "Verify AWS Academy Graduate Cloud Foundations certificate on Credly (opens in a new tab)",
    },
  ],
};
