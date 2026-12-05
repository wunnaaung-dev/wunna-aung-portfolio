"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cases, projectsHead } from "@/content/projects";
import { Panel } from "@/components/comic/Panel";
import { PanelGrid } from "@/components/comic/PanelGrid";
import { Caption } from "@/components/comic/Caption";
import { Stamp } from "@/components/comic/Stamp";
import { useComicReveal } from "@/components/motion/useComicReveal";
import { scrollToEl } from "@/components/motion/SmoothScroll";
import { prefersReduced } from "@/lib/gsap";
import Lightbox from "@/components/ui/Lightbox";

const pad = (n: number) => String(n).padStart(2, "0");
const plateCode = (letter: string, k: number) => `${letter}${k + 1}`;

export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const tabsEl = useRef<HTMLDivElement>(null);
  const wrapEl = useRef<HTMLDivElement>(null);
  const panelEl = useRef<HTMLDivElement>(null);
  const thumbsEl = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [cur, setCur] = useState(0);
  const [plate, setPlate] = useState(0);
  const [lbOpen, setLbOpen] = useState(false);
  const [edges, setEdges] = useState({ l: false, r: false, drag: false });
  const [playKey, setPlayKey] = useState(0);

  const c = cases[cur];
  const n = cases.length;
  const prev = (cur - 1 + n) % n;
  const next = (cur + 1) % n;

  const select = useCallback((k: number, focusTab = false) => {
    setCur(k);
    setPlate(0);
    setPlayKey((p) => p + 1);
    if (focusTab) requestAnimationFrame(() => tabRefs.current[k]?.focus());
  }, []);
  const step = (d: number, focusTab = true) => select((cur + d + n) % n, focusTab);
  const move = useCallback((d: number) => setPlate((p) => (p + d + cases[cur].shots.length) % cases[cur].shots.length), [cur]);

  /* tab strip: edge fades + keep the active tab in view */
  const measure = useCallback(() => {
    const t = tabsEl.current;
    if (!t) return;
    const over = t.scrollWidth > t.clientWidth + 2;
    setEdges({ drag: over, l: over && t.scrollLeft > 4, r: over && t.scrollLeft + t.clientWidth < t.scrollWidth - 4 });
  }, []);
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);
  useEffect(() => {
    const t = tabsEl.current, tab = tabRefs.current[cur];
    if (!t || !tab || t.scrollWidth <= t.clientWidth + 2) return;
    const l = tab.offsetLeft - t.offsetLeft, r = l + tab.offsetWidth;
    if (l < t.scrollLeft + 8 || r > t.scrollLeft + t.clientWidth - 8)
      t.scrollTo({ left: Math.max(0, l - (t.clientWidth - tab.offsetWidth) / 2), behavior: prefersReduced() ? "auto" : "smooth" });
    const id = window.setTimeout(measure, 400);
    return () => clearTimeout(id);
  }, [cur, measure]);

  /* keep the active thumbnail in view */
  useEffect(() => {
    const strip = thumbsEl.current, on = strip?.children[plate] as HTMLElement | undefined;
    if (strip && on) strip.scrollTo({ left: on.offsetLeft - strip.offsetLeft - 20, behavior: prefersReduced() ? "auto" : "smooth" });
  }, [plate, cur]);

  /* drag-to-scroll the file tabs with a mouse */
  const drag = useRef({ on: false, moved: false, x: 0, l: 0 });
  useEffect(() => {
    const t = tabsEl.current;
    if (!t) return;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || t.scrollWidth <= t.clientWidth + 2) return;
      drag.current = { on: true, moved: false, x: e.clientX, l: t.scrollLeft };
    };
    const mv = (e: PointerEvent) => {
      const d = drag.current;
      if (!d.on) return;
      const dx = e.clientX - d.x;
      if (!d.moved && Math.abs(dx) > 6) {
        d.moved = true;
        t.classList.add("dragging");
      }
      if (d.moved) t.scrollLeft = d.l - dx;
    };
    const up = () => {
      const d = drag.current;
      if (!d.on) return;
      d.on = false;
      if (d.moved) {
        t.classList.remove("dragging");
        const w = (tabRefs.current[0]?.offsetWidth ?? 0) + 6;
        if (w > 6) t.scrollTo({ left: Math.round(t.scrollLeft / w) * w, behavior: prefersReduced() ? "auto" : "smooth" });
        window.setTimeout(() => (d.moved = false), 0);
      }
    };
    t.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerup", up);
    return () => {
      t.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", mv);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  /* touch swipe: on the plate = next/prev plate, elsewhere on the file = next/prev file */
  const sw = useRef<{ x: number; y: number; t: number; plate: boolean } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const tgt = e.target as HTMLElement;
    if (e.touches.length !== 1 || tgt.closest(".g-thumbs")) return;
    const t = e.touches[0];
    sw.current = { x: t.clientX, y: t.clientY, t: Date.now(), plate: !!tgt.closest(".g-main") };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const s = sw.current;
    sw.current = null;
    if (!s) return;
    const t = e.changedTouches[0], dx = t.clientX - s.x, dy = t.clientY - s.y;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.6 || Date.now() - s.t > 800) return;
    if (s.plate) move(dx < 0 ? 1 : -1);
    else step(dx < 0 ? 1 : -1, false);
  };

  /* deep links: #case-01 … #case-04 */
  useEffect(() => {
    const fromHash = () => {
      const k = cases.findIndex((x) => x.id === location.hash.slice(1));
      if (k > -1) {
        select(k);
        scrollToEl(document.getElementById("projects"), { immediate: true });
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [select]);

  const shot = c.shots[plate];
  // panels wipe in on scroll the first time, then again on every case switch
  useComicReveal(root, { immediate: playKey > 0, deps: [playKey] });

  return (
    <section className="sec" id="projects" aria-labelledby="projects-h" ref={root}>
      <div className="wrap">
        <header className="ch-head">
          <Caption as="h2" className="cap-head" id="projects-h">
            <span className="cap-eb">{projectsHead.eyebrow}</span>
            <span className="cap-t">
              {projectsHead.title.before}
              <em>{projectsHead.title.em}</em>
              {projectsHead.title.after}
            </span>
          </Caption>
        </header>

        <div className="pj">
          <div className="pj-bar">
            <p className="lbl pj-hint">
              <span className="pj-hint-d">← → or drag</span>
              <span className="pj-hint-t">Swipe</span> to switch files · <span className="pj-hint-d">click</span>
              <span className="pj-hint-t">tap</span> a plate to enlarge
            </p>
            <div className="pj-nav" role="group" aria-label="Case files navigation">
              <button type="button" className="pj-nav-b" aria-label="Previous case file" onClick={() => step(-1, false)}>←</button>
              <span className="pj-count lbl" aria-live="polite">
                <b>{pad(cur + 1)}</b> / {pad(n)}
              </span>
              <button type="button" className="pj-nav-b" aria-label="Next case file" onClick={() => step(1, false)}>→</button>
            </div>
          </div>

          <div className={`pj-tabs-wrap${edges.l ? " more-l" : ""}${edges.r ? " more-r" : ""}`} ref={wrapEl}>
            <div
              className={`pj-tabs${edges.drag ? " can-drag" : ""}`}
              role="tablist"
              aria-label="Case files"
              ref={tabsEl}
              onScroll={measure}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
                if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
              }}
            >
              {cases.map((x, k) => (
                <button
                  key={x.id}
                  type="button"
                  className="pj-tab"
                  role="tab"
                  id={`tab-${x.id}`}
                  aria-controls="pjPanel"
                  aria-selected={k === cur}
                  tabIndex={k === cur ? 0 : -1}
                  ref={(el) => { tabRefs.current[k] = el; }}
                  onClick={(e) => {
                    if (drag.current.moved) { e.preventDefault(); return; }
                    select(k);
                  }}
                >
                  <span className="n">CASE {x.no}</span>
                  <span className="t">{x.name}</span>
                  <span className="s">{x.status} · {x.shots.length} plates</span>
                </button>
              ))}
            </div>
          </div>

          <div
            className="pj-panel"
            id="pjPanel"
            role="tabpanel"
            aria-labelledby={`tab-${c.id}`}
            ref={panelEl}
            key={playKey}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <header className="pj-title">
              <span className="lbl cf">Case File No. {c.no}</span>
              <h3>{c.name}</h3>
            </header>

            <PanelGrid className="pj-grid">
              {/* 1 · the problem */}
              <Panel as="section" className="pj-p1" span={{ col: "1 / 6", row: "1" }} aria-labelledby={`${c.id}-p1`}>
                <Caption as="h4" id={`${c.id}-p1`}>
                  <b>1</b> · The problem
                </Caption>
                <p className="lede">{c.context}</p>
                {c.challenge && <p>{c.challenge}</p>}
              </Panel>

              {/* 2 · what I did (with the evidence plates) */}
              <Panel as="section" className="pj-p2" span={{ col: "6 / 13", row: "1 / span 2" }} aria-labelledby={`${c.id}-p2`}>
                <Caption as="h4" id={`${c.id}-p2`}>
                  <b>2</b> · What I did
                </Caption>
                {c.approach && <p>{c.approach}</p>}
                <ul className="diamond-list">
                  {c.exec.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <div className="g">
                  <div
                    className="g-main"
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); move(e.key === "ArrowRight" ? 1 : -1); }
                    }}
                  >
                    <div className="ev-frame">
                      <button type="button" className="g-open" aria-label="Enlarge plate" onClick={() => setLbOpen(true)}>
                        <div className="ev-clip">
                          <div className="ev-in">
                            <Image src={shot.src} alt={`${c.name}: ${shot.caption}`} width={1600} height={1000} sizes="(max-width: 820px) 88vw, 680px" />
                          </div>
                        </div>
                      </button>
                      <button type="button" className="g-arrow prev" aria-label="Previous plate" onClick={() => move(-1)}>←</button>
                      <button type="button" className="g-arrow next" aria-label="Next plate" onClick={() => move(1)}>→</button>
                      <span className="g-badge">
                        {plateCode(c.letter, plate)} · {plate + 1} / {c.shots.length}
                      </span>
                    </div>
                  </div>
                  <p className="g-cap">
                    <b>Evidence {plateCode(c.letter, plate)}</b>
                    <span>{shot.caption}</span>
                  </p>
                  <div className="g-thumbs" role="group" aria-label="Plates" ref={thumbsEl}>
                    {c.shots.map((s, k) => (
                      <button
                        key={s.src}
                        type="button"
                        className="g-thumb"
                        aria-label={`Plate ${plateCode(c.letter, k)}`}
                        aria-pressed={k === plate}
                        onClick={() => setPlate(k)}
                      >
                        <Image src={s.src} alt="" width={240} height={150} sizes="120px" />
                      </button>
                    ))}
                  </div>
                </div>
              </Panel>

              {/* 3 · the result */}
              <Panel as="section" ground="paper" halftone className="pj-p3" span={{ col: "1 / 6", row: "2" }} aria-labelledby={`${c.id}-p3`}>
                <Caption as="h4" id={`${c.id}-p3`}>
                  <b>3</b> · The result
                </Caption>
                <Stamp size="lg">{c.status}</Stamp>
                {c.result && <p className="res">{c.result}</p>}
                <ul className="craft" aria-label="Tech stack">
                  {c.craft.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                {c.link && (
                  <a className="visit" href={c.link} target="_blank" rel="noopener">
                    Visit the live site ↗
                  </a>
                )}
              </Panel>
            </PanelGrid>

            <nav className="pj-step" aria-label="Case navigation">
              <button type="button" onClick={() => { select(prev); scrollToEl(document.getElementById("projects")); }}>
                <span className="lbl">← Previous file</span>
                <span className="t">{cases[prev].no} · {cases[prev].name}</span>
              </button>
              <button type="button" onClick={() => { select(next); scrollToEl(document.getElementById("projects")); }}>
                <span className="lbl">Next file →</span>
                <span className="t">{cases[next].no} · {cases[next].name}</span>
              </button>
            </nav>
          </div>
        </div>
      </div>

      {lbOpen && (
        <Lightbox
          title={`Case ${c.no} · ${c.name}`}
          caption={`Plate ${plateCode(c.letter, plate)} · ${plate + 1} / ${c.shots.length} · ${shot.caption}`}
          src={shot.src}
          alt={`${c.name}: ${shot.caption}`}
          onPrev={() => move(-1)}
          onNext={() => move(1)}
          onClose={() => setLbOpen(false)}
        />
      )}
    </section>
  );
}
