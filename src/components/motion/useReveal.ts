"use client";

import type { RefObject } from "react";
import { ScrollTrigger, useGSAP, motionOK } from "@/lib/gsap";
import { typeIn } from "@/components/ui/Typed";

/**
 * Adds `.in` to every `.rv` inside `scope` once it scrolls into view (the prototype's
 * IntersectionObserver reveal, driven by ScrollTrigger). The CSS transitions under
 * `html.js` carry the timing. `onIn` runs once per element for story beats.
 */
export function useReveal(scope: RefObject<HTMLElement | null>, onIn?: (el: HTMLElement) => void) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const els = [
        ...(root.matches(".rv") ? [root] : []),
        ...root.querySelectorAll<HTMLElement>(".rv"),
      ];
      if (!motionOK()) {
        els.forEach((el) => el.classList.add("in"));
        return;
      }
      els.forEach((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () => {
            el.classList.add("in");
            // story beat: typewriter labels inside the revealed block
            el.querySelectorAll(".tw").forEach((tw, i) => typeIn(tw, 150 + i * 120, 18));
            onIn?.(el);
          },
        }),
      );
    },
    { scope },
  );
}
