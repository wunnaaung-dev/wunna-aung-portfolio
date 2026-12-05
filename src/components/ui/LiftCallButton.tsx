"use client";

import { useRef, useState, type Ref } from "react";
import { chapters } from "@/content/nav";
import { gsap, useGSAP, prefersReduced } from "@/lib/gsap";

/**
 * Phone nav toggle: a lift call button. Shows the current chapter numeral (none over the hero);
 * open, it morphs into ✕. The morph is CSS on [aria-expanded]; the numeral swap on scroll is GSAP.
 */
export default function LiftCallButton({
  open,
  index,
  onClick,
  ref,
}: {
  open: boolean;
  index: number;
  onClick: () => void;
  ref: Ref<HTMLButtonElement>;
}) {
  const [shown, setShown] = useState(index);
  const num = useRef<HTMLSpanElement>(null);

  const fading = useRef(false);

  // scroll moved to another chapter: fade out → swap → fade in (opacity only, 0.2s each)
  useGSAP(
    () => {
      if (index === shown) return;
      if (prefersReduced() || !num.current) {
        setShown(index);
        return;
      }
      gsap.to(num.current, {
        opacity: 0,
        duration: 0.2,
        ease: "power1.out",
        overwrite: true,
        onComplete: () => {
          fading.current = true;
          setShown(index);
        },
      });
    },
    { dependencies: [index] },
  );
  useGSAP(
    () => {
      if (!fading.current) return;
      fading.current = false;
      gsap.to(num.current, { opacity: 1, duration: 0.2, ease: "power1.out", overwrite: true });
    },
    { dependencies: [shown] },
  );

  const n = index >= 0 ? chapters[index].n : null;
  return (
    <button
      ref={ref}
      type="button"
      className="lift-call"
      aria-expanded={open}
      aria-controls="liftNav"
      aria-label={open ? "Close menu" : n ? `Open menu, current chapter ${n}` : "Open menu"}
      onClick={onClick}
    >
      <span className="lc-num" aria-hidden="true">
        <span ref={num}>{shown >= 0 ? chapters[shown].n : ""}</span>
      </span>
      <svg className="lc-x" viewBox="0 0 17 17" width={17} height={17} aria-hidden="true">
        <path d="M2 2L15 15M15 2L2 15" />
      </svg>
    </button>
  );
}
