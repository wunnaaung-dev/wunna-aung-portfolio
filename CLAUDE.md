# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Wunna Aung · Portfolio

> **Repo state (2026-12-04): `main` scaffolded and ported.** Next.js 16 (App Router, Turbopack, `src/`),
> Tailwind v4, GSAP + Lenis. The prototype port lives in `src/components/sections/*` with prototype class names
> kept in `src/styles/*.css` (all colours via token vars / `color-mix()`). `docs/sections/` does not exist yet.
> Theme branches live in worktrees (§7).

Personal developer portfolio of **Wunna Aung** (Full-Stack Developer, Yangon ↔ Bangkok).
Concept: a **cinematic digital dossier** — Peaky Blinders-style 1920s British industrial noir
meets night-time Bangkok. Projects are presented as case files.

**Read before any task:** this file, then `docs/global-decision.md` (the detailed design spec).
If a section spec in `docs/sections/` disagrees with `docs/global-decision.md`, the global decision wins.
If anything disagrees with the Theme lock below, the Theme lock wins.

**Reference design (the "finished prototype"):** https://claude.ai/artifact/AbkAEJ7cUmUpx4Hxa2YHX5
("Wunna Aung Noir Portfolio", slug `4dbc2245-a95e-4217-ab5a-265d154a6758`). A single static `index.html`
(~1,600 lines of hand-written HTML/CSS/vanilla JS) plus `portrait.webp`, `portrait.jpg`,
`roboto-serif-cond.woff2` and project screenshots `shots/{agentcraft,competition,laundry,pms}-N.jpg`.
Read it with the claude-artifacts `read_artifact` tool (use `offset`/`limit`, it is long), and copy assets into `public/`
with that server's file tools. Do not edit it while porting it.
- It is the source of truth for **markup, copy, layout, measurements and timing**. `main` ports it to
  Next.js; it is not a design to reinterpret.
- Precedence still holds: Theme lock > `docs/global-decision.md` > the prototype. The prototype contains leftovers
  that the spec has since removed: `--my-serif`/`--my-sans` Myanmar font variables, a header comment
  describing a Birmingham "industrial skyline" under the hero, and inline SVG hex colours outside the token table.
  Do not carry these over.
- Porting map: CSS custom properties → `@theme` tokens; the CSS keyframe animations and the `.js` /
  `IntersectionObserver` reveals → GSAP timelines and ScrollTrigger (the pinned `#scene` Bangkok city → the
  ScrollStory section); per-letter `<i>`/`.ltr` spans → SplitText or components; inline data (tape lines,
  case files, route-map stops) → `src/content/*.ts`.

---

## 1. Theme lock — Peaky Blinders × Bangkok (overrides every installed skill)

Both layers must survive on every branch, every section, every animation.

- **Peaky layer** — 1920s British industrial noir: cold blue-grey fog, steel, cobblestone,
  small warm ember / lamp lights, smoke, case-file & dossier language (stamps, plates, file numbers,
  telegraph tape, wax seal), condensed serif display type.
  Atmosphere only — **no** show title, logos, character names, quotes, razor-blade caps or costume props.
  It must never read as a fan site.
- **BKK layer** — night Bangkok: skyline, elevated BTS track, cable-stayed bridge (Rama VIII / Bhumibol style),
  monsoon rain, amber city light, traffic light-trails.
- Every new visual or motion idea must strengthen at least one layer and break neither.
  If an idea could belong to any generic dark portfolio, reject it.

## 2. Locked design (details in docs/global-decision.md)

- **Colour tokens only** — no new hues; tints only via `color-mix()` of these:

  | Token | Hex | Use |
  |---|---|---|
  | `bg` | `#10141D` | page ground (midnight navy) |
  | `deep` | `#0B0E14` | nav, lightbox, deepest fills |
  | `panel` | `#1A1F29` | cards, case panel |
  | `slate` | `#252C39` | raised surfaces |
  | `steel` | `#596474` | rules / lines |
  | `grey2` | `#AAB3C1` | secondary text (fog grey) |
  | `grey` | `#7D8797` | tertiary labels |
  | `paper` | `#D8DCE2` | primary text (cold ivory) |
  | `brass` | `#A07855` | warm thread: section labels, "AUNG", em words |
  | `ember` | `#D9692A` | accent: active states, dots, timeline nodes, seal, STOP marks |
  | `wine` | `#A8481C` | deep ember fills carrying ivory text (stamps, badge) |

- **Fonts only:** Roboto Serif Condensed (all display headings, uppercase, weight 400 — bold is baked in),
  Cormorant Garamond (italic ledes/notes), DM Serif Display (small titles), IBM Plex Sans (body),
  IBM Plex Mono (labels). No other fonts. Never synthesize italic on the display font.
- **Content:** English only (`<html lang="en">`). Full name "Wunna Aung".
  Section order: **Hero → (Scroll story) → About → Experience → Skills → Education → Projects → Contact → Footer**.
  Do not rewrite copy. No "Open to work" anywhere. No side notes beside section titles.
- Hero caption **"Plate I · Bangkok, night"** stays.

## 3. Tech stack

- **Next.js** (latest, App Router) + **TypeScript** strict, `src/` dir, **pnpm**
- **Tailwind CSS v4** — CSS-first; every token above lives in `@theme` in `src/app/globals.css`
  (e.g. `--color-ember: #D9692A;`). Use Tailwind utilities (`bg-bg`, `text-paper`, `border-steel/80`).
  Arbitrary hex values in className are forbidden.
- **Fonts:** `next/font/local` for `/public/fonts/roboto-serif-cond.woff2` (`--font-display`);
  `next/font/google` for Cormorant Garamond, DM Serif Display, IBM Plex Sans, IBM Plex Mono — all as CSS variables.
- **Motion on `main`:** `gsap` (ScrollTrigger, SplitText) + `@gsap/react` + `lenis`.
- **Branch-only:** `motion` (evidence-board), `three` + `@react-three/fiber` + `@react-three/drei` (rain-on-glass).
  Never install these on `main`.
- **Images:** `next/image` (portrait with `priority`).
- **Content:** typed data in `src/content/*.ts` — no CMS.
- **Contact:** Server Action + **Resend** + **zod** validation + honeypot field. Secrets in `.env.local` only;
  keep `.env.example` updated. Never commit secrets.
- **Deploy:** Vercel (+ `@vercel/analytics`). Every pushed branch gets a preview URL.
- **Quality tooling:** ESLint + Prettier, Playwright.

## 4. Project structure

```
src/
  app/            layout.tsx, page.tsx, globals.css (@theme), actions/contact.ts
  components/
    sections/     Hero, ScrollStory, About, Skills, Projects, Experience, Education, Contact, Footer
    ui/           Button, Stamp, SectionHead, Tape, NavClock, RouteMap …
    motion/       SmoothScroll (Lenis ↔ ScrollTrigger), reveal helpers
  content/        hero.ts, about.ts, skills.ts, projects.ts, experience.ts, education.ts
  lib/            gsap.ts (plugin registration, client-only), utils.ts
public/           portrait.webp, portrait.jpg, fonts/
docs/             global-decision.md, sections/*.md
tests/            Playwright specs
```

## 5. Animation rules

- **GSAP owns scroll & timelines** (hero entrance, pinned BKK scroll story, section entrances).
  **Motion owns component gestures/layout** (branch-only). Never animate the same element with both.
- Register GSAP plugins once in `src/lib/gsap.ts`; every animation uses `useGSAP` with a scope so it cleans up.
- Lenis drives scroll; sync it with ScrollTrigger in `<SmoothScroll>`. Anchor links must still work.
- Animate only `transform`, `opacity`, `filter`, `clip-path`. No layout-property animation.
- Enter = ease-out family; never ease-in for entrances.
- **Hero entrance is locked:** runs once, all text readable by ~1.3s.
- **prefers-reduced-motion:** use `gsap.matchMedia()`; show everything in its final state, no loops,
  no pinning tricks that hide content, WebGL replaced by a static image.
- Max 2–3 pinned scroll scenes on the whole page. Scroll must never feel hijacked.
- Pre-reveal transforms must never widen the page: `html, main { overflow-x: clip }`.

## 6. Installed skills — how to use them

| Skill | Use it for | Never let it |
|---|---|---|
| `frontend-design` | execution quality, composition, detail | propose a new aesthetic direction — it is chosen |
| `animate` | curves, durations, properties | change the locked hero sequence |
| `web-design-guidelines` | audit (a11y, focus, forms, perf, motion) before every merge | — |
| `ui-ux-pro-max` | UX rules + pre-delivery checklist | run its design-system generator for style, palette or fonts. If you persist a `MASTER.md`, its content is this file |
| `design-taste-frontend` | browser checker / finish gate, page kind = `software` | deal palettes, font pairings or hero layouts; apply "one section per screen", "no captions under images" or "image credits footer" |

If a skill conflicts with this file, **this file wins** — say which skill rule you overrode and why.

Skills are vendored in `.agents/skills/` (pinned in `skills-lock.json`), **not** `.claude/skills/`, so
Claude Code does not auto-load them: read the relevant `.agents/skills/<name>/SKILL.md` directly.
`design-taste-frontend` is listed above but is **not installed**.

## 7. Branch strategy

1. `main` — faithful build of the finished prototype (the reference design linked at the top) first (all sections, tokens, content, reduced-motion).
2. Then branch from `main` (use `git worktree` to run them side by side on ports 3001–3003):
   - `theme/directors-cut` — Peaky: chapter title cards, smoke, slow reveals. BKK: pinned night-city scroll scene.
     GSAP ScrollTrigger + SplitText + Lenis.
   - `theme/rain-on-glass` — BKK: monsoon rain on the window glass (refraction shader, cursor wipes the fog).
     Peaky: cold fog + ember lamp light in the shader. R3F + GLSL, lazy-loaded, static fallback.
   - `theme/evidence-board` — Peaky: case-file board, red thread linking skills ↔ projects ↔ companies,
     CLOSED stamps. BKK: board pinned over a Bangkok BTS route map. Motion (`layoutId`) + SVG paths;
     list fallback on phones.
   - `theme/comic-lite` — restrained noir comic layout: ink-bordered panels on a 12-col grid, halftone, caption
     boxes, wine stamps, ember as the only spot colour (no pop-comic tropes). Hero = comic cover, case files =
     three panels (problem → what I did → result). Motion is only the panel clip-path wipe (0.5s, 80ms stagger)
     plus the caption drop; this replaces the locked hero entrance on this branch only. Port 3004.
3. Branches change the **experience layer** (motion, interaction, rendering) — not content, tokens or fonts.
   Good pieces may be cherry-picked across branches.

## 8. Definition of done (every task)

- `pnpm lint` and `pnpm build` pass; no TypeScript errors.
- Playwright: page loads at 390 / 768 / 1440 widths, no horizontal scroll, reduced-motion shows all text.
- Mobile Lighthouse performance ≥ 90, accessibility ≥ 95; LCP < 2.5s.
- Keyboard: visible focus on every interactive element; nav, CTA, project tabs and form fully usable.
- No hydration warnings (client-only clock renders `--:--` on the server).
- `web-design-guidelines` audit run before merging into `main`.

## 9. Commands

```
pnpm dev        # local dev
pnpm build      # production build
pnpm lint
pnpm test:e2e   # Playwright (add "test:e2e": "playwright test" to package.json when scaffolding)
pnpm exec playwright test tests/hero.spec.ts          # one spec file
pnpm exec playwright test -g "no horizontal scroll"   # tests matching a title
```

Worktree branches run side by side: `pnpm dev -p 3001` (directors-cut), `3002` (rain-on-glass), `3003` (evidence-board), `3004` (comic-lite).

## 10. Working style

- Read `docs/global-decision.md` and the relevant `docs/sections/*.md` before touching a section.
- Ask before adding a dependency not listed in §3.
- Small, focused commits per section/feature. Never commit `.env*` (except `.env.example`).
- When a decision here changes, update this file and `docs/global-decision.md` in the same commit.