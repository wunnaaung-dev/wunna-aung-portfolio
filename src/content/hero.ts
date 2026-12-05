export const hero = {
  dossier: "Dossier No. 1999 · Case Open",
  first: "Wunna",
  last: "Aung",
  role: "Software Engineer",
  logline: {
    before: "Before I write a line of code, I ask ",
    highlight: "who it’s for and why it matters",
    after: ".",
    second: "Then I build it end to end, from the screen to the server.",
  },
  billing: [
    { label: "Starring", value: "React · Next.js" },
    { label: "With", value: "NestJS · OpenAI" },
  ],
  cta: { label: "Open the case files", href: "#projects" },
  portrait: {
    webp: "/portrait.webp",
    jpg: "/portrait.jpg",
    width: 1000,
    height: 1250,
    alt: "Wunna Aung, half-lit portrait at a rain-streaked window over the Bangkok skyline at night",
  },
  plate: "Plate I · Bangkok, night",
  /** caption on the comic cover's BTS panel (theme/comic-lite) */
  btsCaption: "Interface, API, database · same hands", // nbsp keeps "·" off the start of a line
} as const;

/** Telegraph tape — wording locked by docs/global-decision.md §11c. */
export const tape = [
  "First Class Honours · University of Sunderland",
  "Owned frontend and API across five products in one year",
  "Built an AI workflow platform almost single-handed",
  "Shipped a system that runs a business in production",
  "Turned a 6-step ERP flow into 3",
  "Live vote dashboard for Myanmar’s leading DJ competition",
  "Screen to server · one developer",
  "Meta · AWS · freeCodeCamp certified",
] as const;
