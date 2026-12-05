"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, motionOK } from "@/lib/gsap";
import { Panel } from "./Panel";
import { PanelGrid } from "./PanelGrid";

type Head = { eyebrow: string; title: { before: string; em: string; after?: string } };

/** "§ III · Projects" + "The Case Files" → { no: "III", title: "The Case Files" }: no new copy. */
export const chapterOf = (h: Head) => ({
  no: h.eyebrow.split(" ")[1],
  title: `${h.title.before}${h.title.em}${h.title.after ?? ""}`,
});

/**
 * Director's Cut chapter title card (theme/directors-cut ChapterCard), framed as a comic splash panel.
 * The title is the section's h2. Smoke, lamp and rule are decorative.
 */
export function ChapterSplash({ head, id }: { head: Head; id: string }) {
  const { no, title } = chapterOf(head);
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !motionOK()) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(el);
        // words keep each word unbreakable inside the narrower panel; chars animate exactly as on Director's Cut
        const split = SplitText.create(q(".ch-title"), { type: "words,chars", mask: "chars" });

        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 70%", once: true } });
        tl.from(q(".ch-lamp"), { opacity: 0, scale: 0.6, duration: 1.6, ease: "power2.out" }, 0)
          .from(q(".ch-no"), { opacity: 0, y: 12, filter: "blur(6px)", duration: 1.4, ease: "power3.out" }, 0.1)
          .from(split.chars, { yPercent: 110, opacity: 0, duration: 1.1, stagger: 0.05, ease: "power4.out" }, 0.35)
          .from(q(".ch-rule"), { scaleX: 0, duration: 1.4, ease: "power3.out" }, 0.6);

        // smoke drifts with scroll: slow parallax on three layers
        q(".ch-smoke g").forEach((g, i) =>
          gsap.fromTo(
            g,
            { xPercent: i % 2 ? 8 : -8, opacity: 0.25 },
            {
              xPercent: i % 2 ? -10 : 10,
              opacity: 0.75,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.2 },
            },
          ),
        );
        ScrollTrigger.refresh();
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <PanelGrid className="cgrid-splash">
      <Panel span={{ col: "1 / -1" }} className="cp-splash">
        <div className="ch-splash" ref={root}>
          <svg className="ch-smoke" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <filter id={`smoke-${no}`} x="-20%" y="-50%" width="140%" height="200%">
                <feTurbulence type="fractalNoise" baseFrequency=".006 .02" numOctaves="3" seed={no.length * 7 + no.charCodeAt(no.length - 1)} />
                <feDisplacementMap in="SourceGraphic" scale="90" />
                <feGaussianBlur stdDeviation="14" />
              </filter>
            </defs>
            <g filter={`url(#smoke-${no})`}>
              <ellipse cx="380" cy="190" rx="460" ry="46" />
            </g>
            <g filter={`url(#smoke-${no})`}>
              <ellipse cx="1060" cy="140" rx="420" ry="38" />
            </g>
            <g filter={`url(#smoke-${no})`}>
              <ellipse cx="720" cy="240" rx="560" ry="34" />
            </g>
          </svg>
          <span className="ch-lamp" aria-hidden="true" />
          <div className="ch-in">
            <p className="ch-no lbl">Chapter {no}</p>
            <h2 className="ch-title" id={id}>
              {title}
            </h2>
            <span className="ch-rule" aria-hidden="true" />
          </div>
        </div>
      </Panel>
    </PanelGrid>
  );
}
