export const contactHead = { eyebrow: "§ VI · Contact", title: { before: "Send ", em: "Word", after: "" } };

/** Set to a PDF path in /public (e.g. "/Wunna-Aung-Resume.pdf") to enable the résumé download. */
export const RESUME_URL = "";

export const contact = {
  card: {
    top: "Calling card",
    no: "No. 1999",
    name: "Wunna Aung",
    role: "Software Engineer",
    line: "Full-stack & frontend · Yangon, Myanmar",
  },
  email: "wunnaaung1999.dev@gmail.com",
  resume: { label: "Download résumé", sub: "PDF · Wunna Aung", missing: "Résumé file not attached yet — request it by email." },
  links: [
    { label: "GitHub ↗", href: "https://github.com/wunnaaung-dev" },
    { label: "LinkedIn ↗", href: "https://www.linkedin.com/in/wunna-aung-256116227/" },
  ],
} as const;

export const footer = {
  fin: "Fin.",
  reel: "End of reel · Yangon — Bangkok",
  credits: ["Wunna Aung · Software Engineer · Yangon", "Set in Cormorant Garamond, DM Serif Display and IBM Plex."],
  copyright: "© 2026 Wunna Aung",
  back: "Back to the opening ↑",
} as const;
