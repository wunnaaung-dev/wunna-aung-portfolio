"use client";

import { useEffect, useRef, type RefObject } from "react";
import type Lenis from "lenis";
import { chapters } from "@/content/chapters";
import { sections, type SectionId } from "@/content/nav";
import { scrollToEl } from "@/components/motion/SmoothScroll";
import NavClock from "@/components/ui/NavClock";

const labelOf = (id: SectionId) => sections.find((s) => s.id === id)?.label ?? id;
const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;

/**
 * Phone drawer (< 820px): chapters I–VI as 48px rows, the issue number and the live Yangon clock.
 * Focus is trapped between the Menu button and the drawer; Esc, a link or a resize past 820px closes it.
 */
export default function MobileMenu({
  open,
  active,
  onClose,
  button,
}: {
  open: boolean;
  active: SectionId;
  onClose: () => void;
  button: RefObject<HTMLButtonElement | null>;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.classList.add("menu-open");
    lenis()?.stop();
    root.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });

    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        button.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !root.current || !button.current) return;
      const items = [button.current, ...root.current.querySelectorAll<HTMLElement>("a")];
      const first = items[0], last = items[items.length - 1];
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (i === -1 || i === items.length - 1)) { e.preventDefault(); first.focus(); }
    };
    const mq = matchMedia("(min-width: 820px)");
    const wide = () => mq.matches && onClose();
    document.addEventListener("keydown", key);
    mq.addEventListener("change", wide);
    return () => {
      html.classList.remove("menu-open");
      lenis()?.start();
      document.removeEventListener("keydown", key);
      mq.removeEventListener("change", wide);
    };
  }, [open, onClose, button]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onClose();
    button.current?.focus({ preventScroll: true });
    // the scroll lock is released in the effect cleanup; scroll on the next frame
    requestAnimationFrame(() => scrollToEl(document.getElementById(id)));
  };

  return (
    <div className={`mmenu${open ? " open" : ""}`} id="mobile-menu" ref={root} inert={!open}>
      <nav className="mm-list" aria-label="Chapters">
        {chapters.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className={`mm-row${active === c.id ? " on" : ""}`}
            aria-current={active === c.id ? "true" : undefined}
            onClick={(e) => go(e, c.id)}
          >
            <span className="mm-no">{c.numeral}</span>
            <span className={`mm-title${c.mono ? " mono" : ""}`}>{c.title}</span>
            <span className="mm-sec">{labelOf(c.id)}</span>
          </a>
        ))}
      </nav>
      <div className="mm-foot">
        <span>No. 1999</span>
        <NavClock />
      </div>
    </div>
  );
}
