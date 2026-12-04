export const about = {
  eyebrow: "§ I · About",
  title: { before: "The ", em: "Engineer" },
  sub: "where the UI meets the API.",
  degree:
    "B.Sc. (Hons) Computer System Engineering · University of Sunderland, UK · First Class Honours",
  lede: "I’m a full-stack developer from Yangon who cares less about the stack and more about whether the product works for the people using it.",
  paragraphs: [
    "I spent a year in a five-person R&D team in Bangkok, taking ideas from a rough brief to a working product: asking the questions first, shaping the screens, agreeing the API with the backend, and staying with it until it shipped.",
    "That’s where I do my best work: in the space between product and engineering, turning unclear requirements into software people can actually use.",
  ],
  glance: {
    title: "At a glance",
    fileNo: "File No. 1999",
    rows: [
      { label: "Location", value: "Yangon, Myanmar" },
      { label: "Experience", value: "Full-Stack Developer", note: "Laconic Technology · Bangkok · 2025–26" },
      { label: "Degree", value: "B.Sc. (Hons) Computer System Engineering", note: "University of Sunderland, UK · 2025" },
      { label: "Diploma", value: "Pearson BTEC Level 5 HND in Computing", note: "GUSTO University · 2024 · 12 Distinctions" },
      { label: "Languages", value: "Burmese, English" },
    ],
    certs: [
      { name: "Meta Front-End Developer", by: "Coursera" },
      { name: "JavaScript Algorithms and Data Structures", by: "freeCodeCamp" },
      { name: "AWS Academy Graduate · Cloud Foundations", by: "AWS Academy" },
    ],
  },
} as const;
