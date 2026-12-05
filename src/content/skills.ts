export type SkillLayer = { no: string; title: string; caption: string; stack: string[] };

export const skillsHead = { eyebrow: "§ II · Skills", title: { before: "Tools of the ", em: "Trade", after: "" } };

export const skills: SkillLayer[] = [
  { no: "01", title: "Frontend & UI", caption: "Interfaces and components", stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "React Flow"] },
  { no: "02", title: "Client State & Realtime", caption: "Data fetching, forms, live updates", stack: ["REST APIs", "React Query", "React Hook Form", "Zod", "WebSocket / Socket.io"] },
  { no: "03", title: "Backend & Data", caption: "Services, queues, storage", stack: ["Node.js", "NestJS", "Express", "Python", "FastAPI", "BullMQ", "PostgreSQL", "Oracle", "MongoDB", "Supabase"] },
  { no: "04", title: "AI & LLM Workflows", caption: "Model integration and agents", stack: ["OpenAI API", "Azure OpenAI", "Vercel AI SDK", "Tool Calling", "MCP", "Agent Orchestration", "Human-in-the-Loop", "Approval Guardrails", "Prompt Engineering"] },
  { no: "05", title: "APIs & Integrations", caption: "Third-party systems", stack: ["LINE Messaging API", "Webhooks", "Google Sheets API", "Payload CMS"] },
  { no: "06", title: "Tooling & Infrastructure", caption: "Build, ship, host", stack: ["Git", "Figma", "Postman", "Cursor", "Claude Code", "Vercel", "AWS", "Cloudflare"] },
];

export const skillsFoot = "Ledger closed · 6 layers";
export const skillsNote = "These are the tools I’ve used so far. When a project needs something new, I can learn it quickly.";
