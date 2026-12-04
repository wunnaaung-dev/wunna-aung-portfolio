"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReduced } from "@/lib/gsap";

/** Lenis drives scroll and feeds ScrollTrigger; anchor links keep working (offset for the fixed nav). */
export default function SmoothScroll() {
  useEffect(() => {
    // the page has rendered and hydrated: cancel the head-script failsafe
    (window as unknown as { __wReady?: boolean }).__wReady = true;
    if (prefersReduced()) return;

    const lenis = new Lenis({ anchors: { offset: -84 }, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}

/** Scroll to an element (Lenis when present, native otherwise). */
export function scrollToEl(el: Element | null, opts: { immediate?: boolean } = {}) {
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -84, immediate: opts.immediate });
  else el.scrollIntoView({ behavior: prefersReduced() || opts.immediate ? "auto" : "smooth" });
}
