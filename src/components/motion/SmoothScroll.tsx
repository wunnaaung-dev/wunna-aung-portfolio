"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReduced } from "@/lib/gsap";

/** Lenis drives scroll and feeds ScrollTrigger; anchor links keep working (offset for the fixed nav). */
export default function SmoothScroll() {
  useEffect(() => {
    // the page has rendered and hydrated: cancel the head-script failsafe
    (window as unknown as { __wReady?: boolean }).__wReady = true;

    // a deep link scrolled natively before the pinned scene added its spacer: land on it again
    const fixHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const el = id && !id.startsWith("case-") ? document.getElementById(id) : null;
      if (!el) return;
      const y = Math.max(0, el.getBoundingClientRect().top + scrollY - 84);
      const l = (window as unknown as { __lenis?: Lenis }).__lenis;
      if (l) {
        l.resize();
        l.scrollTo(y, { immediate: true, force: true });
      } else window.scrollTo(0, y);
    };
    const later = () => requestAnimationFrame(fixHash);
    if (document.readyState !== "complete") addEventListener("load", later, { once: true });
    if (prefersReduced()) {
      fixHash();
      return () => removeEventListener("load", later);
    }

    const lenis = new Lenis({ anchors: { offset: -84 }, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    ScrollTrigger.refresh();
    fixHash();

    const t = window.setTimeout(fixHash, 250);
    return () => {
      removeEventListener("load", later);
      clearTimeout(t);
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
  // Lenis already honours html { scroll-padding-top: 84px }; an extra offset would land 168px low
  if (lenis) lenis.scrollTo(el as HTMLElement, { immediate: opts.immediate });
  else el.scrollIntoView({ behavior: prefersReduced() || opts.immediate ? "auto" : "smooth" });
}
