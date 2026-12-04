"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

type Props = {
  title: string;
  caption: string;
  src: string;
  alt: string;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
};

/** Evidence viewer: focus trap, Esc to close, ←/→ to step, swipe on touch, focus returns on close. */
export default function Lightbox({ title, caption, src, alt, onPrev, onNext, onClose }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const tx = useRef(0);

  useEffect(() => {
    const last = document.activeElement as HTMLElement | null;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      last?.focus();
    };
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "Tab" && box.current) {
        const f = [...box.current.querySelectorAll<HTMLButtonElement>("button")].filter((b) => b.offsetParent);
        const i = f.indexOf(document.activeElement as HTMLButtonElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1]?.focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0]?.focus(); }
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [onClose, onNext, onPrev]);

  return (
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label="Evidence viewer"
      ref={box}
      onClick={(e) => {
        const t = e.target as HTMLElement;
        if (t === box.current || t.classList.contains("lb-stage")) onClose();
      }}
      onTouchStart={(e) => (tx.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - tx.current;
        if (Math.abs(dx) > 50) (dx < 0 ? onNext : onPrev)();
      }}
    >
      <div className="lb-top">
        <span className="lbl">{title}</span>
        <button type="button" className="lb-x" aria-label="Close viewer" ref={closeBtn} onClick={onClose}>✕</button>
      </div>
      <div className="lb-stage">
        <button type="button" className="lb-nav" aria-label="Previous plate" onClick={onPrev}>←</button>
        <div className="lb-img">
          <Image src={src} alt={alt} width={1600} height={1000} sizes="94vw" />
        </div>
        <button type="button" className="lb-nav" aria-label="Next plate" onClick={onNext}>→</button>
      </div>
      <p className="lbl lb-cap">{caption}</p>
    </div>
  );
}
