export type XpRecord = {
  rec: string;
  role: string;
  company: string;
  note: string;
  badge: string;
  summary: string;
  craft?: string[];
};

export const experienceHead = { eyebrow: "§ IV · Experience", title: { before: "The Track ", em: "Record", after: "" } };

export const experience: XpRecord[] = [
  {
    rec: "Record 01",
    role: "Full-Stack Developer",
    company: "Laconic Technology",
    note: "· In-house R&D, 5 developers",
    badge: "BANGKOK · SEP 2025 – AUG 2026",
    summary: "Owned frontend and API integration across five products, from first requirements to a system now running in production.",
    craft: ["Next.js", "React", "TypeScript", "NestJS", "BullMQ", "MongoDB", "OpenAI", "LINE API", "Payload CMS", "WebSocket"],
  },
  {
    rec: "Record 02",
    role: "Freelance Developer",
    company: "Independent",
    note: "· Alongside my final year",
    badge: "YANGON · 2025",
    summary: "Took on freelance projects while finishing my degree: a real-time voting dashboard for a live DJ competition broadcast, and a point-of-sale (POS) system.",
  },
];
