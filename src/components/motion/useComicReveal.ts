"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP, motionOK } from "@/lib/gsap";

const WIPE = 0.5;
const STAGGER = 0.08;

/**
 * Panels enter in reading (DOM) order: clip-path wipe left → right, 0.5s ease-out, 80ms stagger;
 * each panel's caption drops 6px after its panel. Nothing else moves.
 * Hidden start states exist only under `html.js` (never under prefers-reduced-motion).
 *
 * `immediate`: play on mount instead of on scroll (hero cover, case switches).
 * `instantSkip`: show the final state at once on a repeat visit (`html.hero-instant`).
 */
export function useComicReveal(scope: RefObject<HTMLElement | null>, { immediate = false, instantSkip = false, deps = [] as unknown[] } = {}) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root || !motionOK()) return;
      const panels = gsap.utils.toArray<HTMLElement>(".cgrid:not(.cgrid-splash) > .cp", root);
      const done = (p: HTMLElement) => () => p.style.setProperty("clip-path", "none");

      const play = (batch: Element[]) => {
        const tl = gsap.timeline();
        (batch as HTMLElement[]).forEach((p, i) => {
          const at = i * STAGGER;
          tl.fromTo(
            p,
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: WIPE, ease: "power2.out", onComplete: done(p) },
            at,
          );
          const caps = p.querySelectorAll(".cap");
          if (caps.length) tl.fromTo(caps, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, at + WIPE);
        });
      };

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (immediate) {
          // a repeat visit in the same session skips the cover entrance (the prototype's hero-instant)
          if (instantSkip && document.documentElement.classList.contains("hero-instant")) {
            panels.forEach((p) => done(p)());
            gsap.set(root.querySelectorAll(".cgrid:not(.cgrid-splash) > .cp .cap"), { opacity: 1, y: 0 });
            return;
          }
          play(panels);
        } else {
          ScrollTrigger.batch(panels, { start: "top 90%", once: true, onEnter: play });
        }
      });
    },
    { scope, dependencies: deps, revertOnUpdate: true },
  );
}
