export type Shot = { caption: string; src: string };

export type CaseFile = {
  id: string;
  no: string;
  letter: string;
  name: string;
  year: string;
  /** kept as data; not shown anywhere in the UI */
  status: string;
  role: string;
  context: string;
  challenge?: string;
  approach?: string;
  result?: string;
  exec: string[];
  craft: string[];
  link?: string;
  shots: Shot[];
};

export const cases: CaseFile[] = [
  {
    id: "case-01", no: "01", letter: "A", name: "Sati", year: "2026", status: "Live",
    role: "Solo build",
    context: "Logging every expense by hand is tedious, so most people give up within a week, especially when they spend in more than one currency.",
    challenge: "I also didn't want to keep anyone's financial data on my server.",
    approach: "Built a tracker where you type, snap or say an expense, and it lands in your own Google Sheet or Notion database.",
    exec: [
      "AI turns a text note, a receipt or transfer slip, or a voice memo into a structured entry, with a confirm step before it saves",
      "Records live in the user's own storage. The server keeps only accounts, encrypted tokens and duplicate-check hashes",
      "Each record keeps its own currency (THB, MMK or USD), and the income vs expense charts show one currency at a time",
    ],
    craft: [
      "React", "Vite", "TypeScript", "Tailwind CSS",
      "FastAPI", "Python", "SQLAlchemy", "Alembic",
      "Gemini API",
      "Google Sheets API", "Notion API", "Google & Notion OAuth",
      "Neon Postgres", "Render", "Vercel",
    ],
    link: "https://ai-expense-tracker-frontend-pied.vercel.app",
    shots: [
      { caption: "Dashboard: net, income vs expense and Quick add (type, slip or voice)", src: "/shots/sati-1.jpg" },
      { caption: "Review step: AI reads a Burmese text note into a structured entry", src: "/shots/sati-2-v2.jpg" },
      { caption: "Slip upload: transfer slips and receipts, up to 10 photos", src: "/shots/sati-3.jpg" },
      { caption: "Transactions read straight from the user's Google Sheet", src: "/shots/sati-4.jpg" },
      { caption: "Insights: one currency at a time (THB, MMK, USD)", src: "/shots/sati-5.jpg" },
      { caption: "Settings: storage (Google Sheets / Notion), currency defaults, AI reads", src: "/shots/sati-6.jpg" },
    ],
  },
  {
    id: "case-02", no: "02", letter: "B", name: "AgentCraft", year: "2026", status: "Demo",
    role: "Built nearly the whole app",
    context: "AI agents mapped to a company's real departments, running business workflows with a human in the loop.",
    challenge: "There was no real company data to build on.",
    approach: "Built the knowledge base from sample data and rewrote the prompts until the generated workflows held up.",
    exec: [
      "Built nearly the whole app: org canvas, workflow builder with 12 node types, live runs over WebSocket",
      "AI turns a business document into departments, roles and starter workflows",
      "Wired the LINE Messaging API so a manager can trigger and approve workflows from a chat message",
    ],
    craft: ["Next.js", "React Flow", "NestJS", "BullMQ", "MongoDB", "OpenAI", "LINE API"],
    shots: [
      { caption: "Workflow builder, completed live run", src: "/shots/agentcraft-1.jpg" },
      { caption: "Org canvas: departments, managers and workers", src: "/shots/agentcraft-2-v2.jpg" },
      { caption: "Human review branch: approve or reject", src: "/shots/agentcraft-3.jpg" },
      { caption: "Workflows generated from a business document", src: "/shots/agentcraft-4-v2.jpg" },
    ],
  },
  {
    id: "case-03", no: "03", letter: "C", name: "Ai PMS", year: "2026", status: "In production",
    role: "Owner of the Booking module",
    context: "The internal system a Bangkok coworking operator's staff use for bookings, office rentals, deposits and contracts.",
    challenge: "Version one followed a textbook flow. The operations team didn't work that way.",
    approach: "Reworked the flow over several rounds of review until it matched how the business actually runs.",
    result: "In production, and people use it.",
    exec: [
      "Owned the Booking module: approvals, status changes, tax invoices",
      "Forms and server state with React Hook Form, Zod and React Query",
    ],
    craft: ["Next.js", "TypeScript", "React Query", "Zod"],
    shots: [
      { caption: "Booking detail: status, time window, tax invoice (customer data hidden)", src: "/shots/pms-1.jpg" },
      { caption: "Booking & Reservation module summary", src: "/shots/pms-4-v2.jpg" },
      { caption: "Module dashboard with live summary cards", src: "/shots/pms-2-v2.jpg" },
      { caption: "Project, building and floor hierarchy", src: "/shots/pms-3.jpg" },
    ],
  },
  {
    id: "case-04", no: "04", letter: "D", name: "Competition Platform", year: "2026", status: "Partner build",
    role: "Owner of the organizer side",
    context: "Organizers describe a university competition and AI drafts it. Rounds are scored by AI and human judges.",
    challenge: "Slow third-party integrations cut requests off mid-flight.",
    approach: "Moved creation to an async flow with the backend developer and streamed results over WebSocket.",
    exec: ["Owned the organizer side: event creation, rounds, weighted judge logic, social publishing"],
    craft: ["React", "WebSocket", "Spring Boot API"],
    shots: [
      { caption: "Scoring with weighted AI judges", src: "/shots/competition-4.jpg" },
      { caption: "Name your event: AI drafts the rest in the background", src: "/shots/competition-1.jpg" },
      { caption: "Event overview", src: "/shots/competition-2-v2.jpg" },
      { caption: "Qualification rounds and judge logic", src: "/shots/competition-3.jpg" },
      { caption: "Participant team view", src: "/shots/competition-5-v2.jpg" },
    ],
  },
  {
    id: "case-05", no: "05", letter: "E", name: "Smart Laundry ERP", year: "2026", status: "Paused",
    role: "Pricing wizard and core screens",
    context: "An ERP for an industrial laundry, covering the whole operation from hotel pickup to factory machines to invoicing.",
    challenge: "Real tracking needed IoT hardware that never arrived.",
    approach: "Built a simulated intake flow so the client could still walk the entire process end to end.",
    exec: [
      "A 4-step pricing rule wizard with readable IF/THEN rules and live previews",
      "Orders, routes, dispatch, linen tracking and billing screens",
    ],
    craft: ["React", "Vite", "shadcn/ui", "Spring Boot API"],
    shots: [
      { caption: "Pricing rules grouped by client contract (names hidden)", src: "/shots/laundry-1-v2.jpg" },
      { caption: "Wizard step 3: service level with live price preview", src: "/shots/laundry-2-v2.jpg" },
      { caption: "Wizard step 4: surcharges", src: "/shots/laundry-3-v2.jpg" },
      { caption: "Readable IF/THEN rule drawer", src: "/shots/laundry-4.jpg" },
      { caption: "Active orders with Simulate Intake", src: "/shots/laundry-5-v2.jpg" },
    ],
  },
  {
    id: "case-06", no: "06", letter: "F", name: "Laco Invoice", year: "2026", status: "Internal product",
    role: "Built the shared data table",
    context: "Pulls TikTok Shop and Lazada sales into one place, reconciles them with the company's ERP and issues Thai tax invoices (VAT 7%).",
    exec: [
      "Built the reusable data table used across products, customers and orders",
      "Column sort, hide and reset, filters and CSV export",
    ],
    craft: ["React", "TypeScript", "TanStack Table", "TanStack Query"],
    shots: [
      { caption: "Products table: per-column sort, search and hide", src: "/shots/invoice-1.jpg" },
      { caption: "Customer directory on the same table (customer data masked)", src: "/shots/invoice-2.jpg" },
      { caption: "Marketplace products: mapping rate and ERP status filters", src: "/shots/invoice-3.jpg" },
      { caption: "Issued Thai tax invoice / receipt, VAT 7% (customer details hidden)", src: "/shots/invoice-4.jpg" },
    ],
  },
];
