# Portfolio — Global design decisions

These decisions apply to every section. Where a section spec in `docs/sections/*.md` says otherwise
(e.g. EN/MY strings, old charcoal/brass/burgundy colours, side notes, status pills), **this file wins**.
The Theme lock in `CLAUDE.md` sits above both.
The reference prototype (https://claude.ai/artifact/AbkAEJ7cUmUpx4Hxa2YHX5) sits below this file: where it
differs from anything here, this file wins.

---

## 1. Language

English only. No Burmese layer, no EN/MY toggle, no Noto Myanmar fonts, no language-switching CSS or
localStorage. `<html lang="en">`.

## 2. Name & identity

Full name is **Wunna Aung**.

- **Hero `h1`:** `aria-label="Wunna Aung"`, two lines — "WUNNA" (`paper`, cold ivory) / "AUNG" (`brass`).
  Each letter is its own `aria-hidden` span for the rise animation; AUNG continues the stagger.
  ```css
  .marquee { container-type: inline-size }
  .name { font: 400 min(18.5cqi, 196px)/.88 var(--font-display);
          letter-spacing: -.005em; white-space: nowrap; text-transform: uppercase }
  ```
- **Nav brand:** monogram "W" (21px) + "WUNNA AUNG" (21px, letter-spacing .2em), both display font.
- **Hero dossier line:** "Dossier No. 1999 · Case Open" (1999 = birth year).

## 3. Colour theme — "cold fog"

From the Peaky Blinders reference still: blue-grey fog, steel, cobblestone, small warm lamp/ember lights.

| Token | Hex | Role |
|---|---|---|
| `bg` | `#10141D` | midnight navy page ground |
| `deep` | `#0B0E14` | nav, lightbox, deepest fills |
| `panel` | `#1A1F29` | cards, case panel |
| `slate` | `#252C39` | raised surfaces |
| `steel` | `#596474` | rules; `line = color-mix(in srgb, steel 80%, transparent)` |
| `grey2` | `#AAB3C1` | fog grey — secondary text |
| `grey` | `#7D8797` | tertiary labels |
| `paper` | `#D8DCE2` | cold ivory — primary text |
| `brass` | `#A07855` | muted amber — the warm thread: section labels, "AUNG", em words, résumé button, brass rules |
| `ember` | `#D9692A` | accent — active project tab line, active thumbnail, status dots, Experience timeline nodes (glow `rgba(217,105,42,.35)`), map route/pin, wax seal, telegraph-tape STOP marks, case-story part numbers |
| `wine` | `#A8481C` | deep ember fills carrying ivory text (Placeholder / Paused stamps, First Class Honours badge) |

- **Paper props** (calling card, route map): cold ivory paper gradient `#E9ECF0 → #D8DCE2 → #C3C9D2`
  with navy ink (`#10141D` / `#2B3340`).
- **Wax seal:** ember gradient `#E07A3A → #D9692A → #7A3212`, letter `#F6E3D3`.

## 4. Hero fog (hero only)

Three slow drifting fog bands (radial gradients of fog grey at ~0.08–0.11 opacity, `translateX ±7%`
over 55–95s, alternate) plus a soft skewed light shaft (cold ivory 0.03–0.075) that fades in after the
curtain. Static under `prefers-reduced-motion`. **No fog in other sections.**

## 5. Phone route-map chip

48px wide, 30px map icon, near-opaque dark background, bottom-left.

## 6. Nav

No scroll-progress line under the nav. The nav keeps only its static bottom border; reading position is
shown by the active nav link (§11b) and the route map.

**Phone nav (≤860px) — the lift.** The 60px bar holds the wordmark and a lift call button (`LiftCallButton`):
icon only, brass ring + ember inner ring, the current chapter numeral (none over the hero), ✕ when open.
It opens `LiftNav`, a dialog under the bar: steel doors part on a brass floor-indicator dial (I–VI, ember
needle), a FLOOR readout, the six chapters as floor buttons, and "No. 1999 | Yangon clock" at the foot.
Picking a floor swings the needle, closes the doors, jumps to the section behind them, then fades out.
Reduced motion: no doors, no needle tween, instant show/hide. Desktop (≥861px) never mounts it.
**Lift sounds** (Web Audio, synthesized — no files): door rumble (+ thunk as the doors meet), brass button
click, a tick per numeral the needle passes, and an arrival bell (E6 going up, E6–C6 "ding–dong" going down).
Short and quiet; the AudioContext starts only inside the visitor's own tap/keypress, never on load. A mute
toggle (top-right of the dial) persists as `localStorage["wa-sound"]`. Reduced motion keeps click + bell
(no doors → no rumble, no needle sweep → no ticks).
The phone route-map chip carries no "03 / 07" counter. Chapters live in `src/content/nav.ts`.

## 7. Hero portrait

The real photo ("Noir_Window_Gaze": half-lit, gazing left out of a rain-streaked window over night Bangkok,
dark overcoat, glasses). It replaces the old silhouette SVG, drawn tower backdrop, bokeh spans,
window-light bands and rim-light trace.

- **Files:** `/public/portrait.webp` (1000×1250, q82, ~27 KB) + `/public/portrait.jpg` fallback (~69 KB).
  In Next.js use `next/image` with `priority`, `width={1000} height={1250}`,
  alt "Wunna Aung, half-lit portrait at a rain-streaked window over the Bangkok skyline at night".
- `object-fit: cover; object-position: 50% 24%` (keeps the face in the 1:1 phone crop);
  `filter: saturate(.92) contrast(1.04) brightness(1.04)`.
- **Stage mask** — all four edges dissolve:
  `radial-gradient(ellipse 52% 54% at 50% 44%, #000 42%, rgba(0,0,0,.55) 70%, transparent 98%)`
  intersected with `linear-gradient(transparent 0, #000 16%, #000 64%, transparent 96%)`.
- **Face-lift overlay** (screen blend): `radial-gradient(ellipse 22% 16% at 42% 31%, rgba(226,214,196,.16), transparent 70%)`
  plus a faint amber floor glow — keeps the lit side of the face readable without brightening the photo.
- Caption **"Plate I · Bangkok, night"** only. **No status pill** under the portrait.
- **Entry:** photo fades in and slides 14px (the "turn" animation), 1.0s delay.

## 8. Bangkok city scene

The city (Bangkok skyline + elevated BTS + cable-stayed bridge + traffic) lives in the **pinned scroll scene
between Hero and About** — see `docs/sections/scroll-story.md`. It replaces the old hero-horizon spec.

## 9. No sideways scroll

`html { overflow-x: clip }` and `main { overflow-x: clip }`. Pre-reveal transforms (cards sliding in from
the right, stamps and the wax seal scaled up before they "land") must never widen the page.

## 10. Display typeface

ONE free font for every display heading: **Roboto Serif Condensed**.

- Rejected — do not use: Roman Wood Type JNL (paid font, not licensed), Sprat, League Gothic.
- Build: Roboto Serif (Google Fonts, SIL OFL 1.1) instanced to a static font at `wdth 50, wght 720, opsz 144, GRAD 0`,
  subset to Basic Latin + `· – — ‘ ’ “ ” … • © é` → `/public/fonts/roboto-serif-cond.woff2` (~13 KB).
  Load with `next/font/local` as `--font-display`
  (fallback stack: `"Roboto Serif", Georgia, serif`), `font-weight: 400`, `display: swap`.
- Always `text-transform: uppercase`, weight 400 (bold is baked in), never synthesized italic.

| Use | Size |
|---|---|
| Hero name, nav monogram + wordmark | see §2 |
| Calling-card name | `clamp(34px, 4.4vw, 56px)`, letter-spacing .08em |
| Section titles `.sec-head h2` | `clamp(52px, 6.8vw, 100px)/.94`, letter-spacing −.005em; brass em word, `font-style: normal` |
| About h2 | `clamp(52px, 6vw, 92px)`; second line "where the UI meets the API." stays Cormorant italic (.4em, no uppercase) |
| Project panel case title | `clamp(38px, 3.9vw, 56px)/1` |
| Experience role titles | `clamp(30px, 3.1vw, 42px)/1.02` |
| Education credential titles | `clamp(26px, 2.7vw, 36px)/1.08` |

Other fonts: Cormorant Garamond (italic ledes/notes), DM Serif Display (project tabs, plate captions,
skills layer names, pager), IBM Plex Sans (body), IBM Plex Mono (labels).

## 11. "Live dossier" details

Inspired by freeagency.ai's small live UI details. Only these two are approved, plus the telegraph tape.

### a) Live local time (Asia/Yangon — real data, never fake a status)

- Nav, ≥1320px only: after the brand, a hairline divider, then mono label
  "● YANGON 09:52 GMT+6:30" (ember dot pulsing opacity 1 → .35, 2.4s; time in `paper`, `tabular-nums`).
  At ≥1320px `.brand` loses `margin-right: auto` and `.nav-clock` takes it, so links stay right-aligned.
- JS: `Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', hour: '2-digit', minute: '2-digit', hour12: false })`.
  Render `HH<span class="c">:</span>MM` into every `time.ygn-time`; set `datetime="YYYY-MM-DDTHH:MM+06:30"`.
  First update aligned to the next minute boundary, then every 60s; redraw on `visibilitychange`.
  Colon blinks (`steps(1)`, 2s).
- **Client-only component** — render `--:--` on the server to avoid hydration mismatch.

### b) Active nav link

Active nav link = underline + paper text; no label above it (the old "On file" tag is removed).
`aria-current="true"` marks the link of the section in view. The underline is the existing
`.links a::after` rule (1px, `var(--color-brass)`, `scaleX(0 → 1)` in .6s), shared with hover; in the phone
drawer it is a 40px underline at the row's left edge. Nothing else in the nav changes with the active section.
Exception, phone lift only (§6): the active floor row fills its key ember and its label reads "ON FILE",
and the call button shows the current chapter numeral.

### c) Telegraph tape (bottom of the hero)

- Absolute, `bottom: clamp(18px, 2.6vw, 34px)`, full width, above the fog.
- Band: hairline top/bottom borders, faint inner dashed lines (fog grey .08), bg `rgba(11,14,20,.62)`.
- Fixed left tag "● WIRE" (brass text, ember pulsing dot, aligned to the content column,
  solid → transparent gradient so text slides under it).
- Track: two identical runs, `translateX(0 → -50%)` 90s linear infinite; paused on hover;
  edge mask fades 6% each side. Each line: mono 11.5px uppercase, letter-spacing .2em, `grey2`,
  separated by a boxed ember "STOP" (9px, 1px ember border at .55) — telegram style.
- **Content — keep the wording exactly (all true):**
  1. First Class Honours · University of Sunderland
  2. Owned frontend and API across five products in one year
  3. Built an AI workflow platform almost single-handed
  4. Shipped a system that runs a business in production
  5. Turned a 6-step ERP flow into 3 *(ERP redesign reached dev stage only — never say "shipped" here)*
  6. Live vote dashboard for Myanmar’s leading DJ competition
  7. Screen to server · one developer
  8. Meta · AWS · freeCodeCamp certified
- a11y: `role="marquee"` with all eight lines in `aria-label`; the moving runs are `aria-hidden`.
- Enters with the hero (fade-up, 3.1s delay). Keeps scrolling in hero-instant / hero-fast modes
  (exclude `.tp-track` from those overrides). `prefers-reduced-motion`: static, no loop.

## 12. No "Open to work"

Nowhere: no hero status pill, no "open to … roles" tape line, no open-to-work badges or banners.

## 13. No side notes beside section titles

Section headers are **eyebrow + h2 + brass rule only**. Removed notes (do not reintroduce):
Skills, Projects, Experience, Education and Contact `.sec-note` italic lines.
(About's degree line under its title stays — it is not a side note.)

## 14. Chapter splash titles (theme/comic-lite)

Each section opens with a Director’s Cut chapter card in a paper-bordered splash panel. The title is the
section’s only h2; nav labels are unchanged. Page order follows the chapter numbers. Single source: `chapters` in `src/content/nav.ts`.

| Section | Eyebrow | Title |
|---|---|---|
| About | Chapter I | `git init` |
| Experience | Chapter II | Commit History |
| Skills | Chapter III | The Stack |
| Education | Chapter IV | The Source Code |
| Projects | Chapter V | The Case Files |
| Contact | Chapter VI | Open a Ticket |

- `git init` is code: IBM Plex Mono 500, lowercase (never uppercased), one line, letter-spacing −.01em,
  0.82× the serif title size. Every other title: Roboto Serif Condensed, uppercase.
- Eyebrow `Chapter N` (IBM Plex Mono, brass, .42em), brass rule fading at both ends; SplitText char entrance.

---

## Section specs

Detailed per-section specs live in `docs/sections/`:
`hero.md`, `hero-story-text.md`, `scroll-story.md`, `about.md`, `skills.md`, `projects.md`, `experience.md`,
`education.md`, `contact.md`, `footer.md`, `route-map.md`, `section-entrances.md`.
Apply this file on top of each.