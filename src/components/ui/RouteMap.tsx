"use client";

import { useEffect, useRef, useState } from "react";
import { sections, routeStops, ROUTE_PATH } from "@/content/nav";
import { scrollToEl } from "@/components/motion/SmoothScroll";
import { prefersReduced } from "@/lib/gsap";

const MINI = "M8 48C14 40 12 32 22 28S30 16 38 12";
const pct = (y: number) => `${((y / 454) * 100).toFixed(3)}%`;
const pad = (n: number) => String(n).padStart(2, "0");

/** Fixed route map: Yangon → Bangkok, the pin follows the reader down the page. */
export default function RouteMap() {
  const [open, setOpen] = useState(false);
  const [k, setK] = useState(0);
  // phones: the chip waits until the hero has scrolled out, so it never sits on the cover text
  const [away, setAway] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const route = useRef<SVGPathElement>(null);
  const done = useRef<SVGPathElement>(null);
  const mini = useRef<SVGPathElement>(null);
  const miniDone = useRef<SVGPathElement>(null);
  const pin = useRef<HTMLSpanElement>(null);
  const needle = useRef<SVGGElement>(null);
  const miniDot = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const r = route.current, d = done.current, m = mini.current, md = miniDone.current;
    if (!r || !d || !m || !md) return;
    const total = r.getTotalLength();
    const miniLen = m.getTotalLength();
    // arc length at each stop
    const at = routeStops.map(([x, y]) => {
      let best = 0, bd = Infinity;
      for (let s = 0; s <= total; s += 1) {
        const p = r.getPointAtLength(s);
        const dd = (p.x - x) ** 2 + (p.y - y) ** 2;
        if (dd < bd) { bd = dd; best = s; }
      }
      return best;
    });
    d.style.strokeDasharray = `${total}`;
    md.style.strokeDasharray = `${miniLen}`;

    let ang = 0, vel = 0, lastY = scrollY, raf = 0, idx = -1;
    const reduce = prefersReduced();

    const update = () => {
      const mid = scrollY + innerHeight * 0.4;
      const tops = sections.map(({ id }) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + scrollY : 0;
      });
      let i = 0;
      for (let j = 0; j < tops.length; j++) if (tops[j] <= mid) i = j;
      const f = i < tops.length - 1 ? Math.min(1, Math.max(0, (mid - tops[i]) / (tops[i + 1] - tops[i] || 1))) : 0;
      const L = i < at.length - 1 ? at[i] + (at[i + 1] - at[i]) * f : at[at.length - 1];
      d.style.strokeDashoffset = `${total - L}`;
      const mL = (miniLen * (i + f)) / (at.length - 1);
      md.style.strokeDashoffset = `${miniLen - mL}`;
      const mp = m.getPointAtLength(mL);
      miniDot.current?.setAttribute("transform", `translate(${mp.x} ${mp.y})`);
      const p = r.getPointAtLength(L), s = (paper.current?.clientWidth ?? 140) / 140;
      if (pin.current) pin.current.style.transform = `translate(${p.x * s}px, ${p.y * s}px)`;
      if (i !== idx) { idx = i; setK(i); }
    };
    const spring = () => {
      vel += -0.07 * ang;
      vel *= 0.9;
      ang = Math.max(-70, Math.min(70, ang + vel));
      needle.current?.setAttribute("transform", `rotate(${ang.toFixed(2)})`);
      raf = Math.abs(vel) + Math.abs(ang) > 0.05 ? requestAnimationFrame(spring) : 0;
    };
    const onScroll = () => {
      update();
      if (reduce) return;
      vel += (scrollY - lastY) * 0.08;
      lastY = scrollY;
      if (!raf) raf = requestAnimationFrame(spring);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", update);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setAway(!e.isIntersecting), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const click = (e: MouseEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", key);
    document.addEventListener("click", click);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("click", click);
    };
  }, [open]);

  const go = (id: string) => {
    scrollToEl(document.getElementById(id));
    if (matchMedia("(max-width: 860px)").matches) window.setTimeout(() => setOpen(false), 350);
  };

  return (
    <div className={`pmap${open ? " open" : ""}${away ? " pmap--away" : ""}`} ref={root}>
      <button type="button" className="pm-fold" aria-label="Open the route map" aria-expanded={open} aria-controls="pmPaper" onClick={(e) => { e.stopPropagation(); setOpen(true); }}>
        <svg viewBox="0 0 48 60" aria-hidden="true">
          <path className="pf-paper" d="M2 4L24 2L46 5L45 57L23 58L3 56Z" />
          <path className="pf-fold" d="M24 2L23 58" />
          <path d={MINI} className="route" ref={mini} />
          <path d={MINI} className="done" ref={miniDone} />
          <circle id="pmMiniDot" r={2.6} ref={miniDot} />
        </svg>
        <span className="pm-fold-t">
          <b>Map</b>
          <i>{pad(k + 1)} / {pad(sections.length)}</i>
        </span>
      </button>
      <div className="pm-paper" id="pmPaper" ref={paper} inert={!open}>
        <p className="pm-title">
          Route map
          <small>Yangon — Bangkok</small>
        </p>
        <button type="button" className="pm-close" aria-label="Fold the map" onClick={() => setOpen(false)}>✕</button>
        <div className="pm-body">
          <svg className="pm-svg" viewBox="0 0 140 454" aria-hidden="true">
            <path className="grid" d="M0 50H140M0 100H140M0 150H140M0 200H140M0 250H140M0 300H140M0 350H140M0 400H140M35 0V454M70 0V454M105 0V454" />
            <path className="river" d="M140 120C112 150 120 196 96 226C76 252 90 300 68 330C52 352 60 390 40 454" />
            <path className="rails" d="M0 151H140M0 303H140" />
            <path className="route" d={ROUTE_PATH} ref={route} />
            <path className="done" d={ROUTE_PATH} ref={done} />
            <g className="compass" transform="translate(122 110)">
              <circle r={9} />
              <g ref={needle}>
                <path className="ember-fill" d="M0 -7L2 0H-2Z" />
                <path className="ink-fill" d="M0 7L2 0H-2Z" />
              </g>
              <circle r={1.6} className="ink-fill" />
            </g>
            <text x={122} y={132} textAnchor="middle">N</text>
          </svg>
          {sections.map((s, j) => (
            <button
              key={s.id}
              type="button"
              className={`pm-stop${j === k ? " on" : ""}`}
              style={{ top: pct(routeStops[j][1]), left: `${routeStops[j][0]}px` }}
              aria-label={`Go to ${s.label}`}
              aria-current={j === k ? "location" : undefined}
              onClick={() => go(s.id)}
            >
              <span className="pm-dot" aria-hidden="true" />
              <span className="pm-name">{s.label}</span>
            </button>
          ))}
          <span className="pm-pin" ref={pin} aria-hidden="true">
            <i />
            <b>You are here</b>
          </span>
        </div>
      </div>
    </div>
  );
}
