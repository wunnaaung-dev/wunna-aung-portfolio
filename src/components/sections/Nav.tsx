"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { sections } from "@/content/nav";
import { useActiveSection } from "@/components/motion/ActiveSection";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { prime } from "@/lib/liftSound";
import NavClock from "@/components/ui/NavClock";
import LiftCallButton from "@/components/ui/LiftCallButton";
import LiftNav, { type LiftNavHandle } from "@/components/ui/LiftNav";

export default function Nav() {
  const { id: active, index } = useActiveSection();
  const phone = useMediaQuery("(max-width: 860px)");
  // `mounted`: the lift dialog exists; `open`: the call button shows ✕ (flips back as the dialog fades)
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const callBtn = useRef<HTMLButtonElement>(null);
  const lift = useRef<LiftNavHandle>(null);

  // widened past 860px while open: drop the lift (its unmount restores scroll and the page)
  if (!phone && mounted) {
    setMounted(false);
    setOpen(false);
  }

  const onFade = useCallback(() => setOpen(false), []);
  const onClosed = useCallback(() => {
    setMounted(false);
    setOpen(false);
    callBtn.current?.focus({ preventScroll: true });
  }, []);
  const toggle = () => {
    prime(); // the lift's sounds may only start inside the visitor's own gesture
    if (mounted) lift.current?.close();
    else {
      setMounted(true);
      setOpen(true);
    }
  };

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="brand" href="#top" aria-label="Wunna Aung, back to top"
          onClick={(e) => {
            if (!mounted) return;
            e.preventDefault();
            prime();
            lift.current?.close();
          }}
        >
          <Image className="mark" src="/nav-logo-84h.png" width={107} height={84} alt="" aria-hidden priority unoptimized />
          <b>
            Wunna <span className="au">Aung</span>
          </b>
        </a>
        <div className="issue">
          <span>No. 1999</span>
          <NavClock />
        </div>
        <nav className="links" aria-label="Sections">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        {phone && <LiftCallButton ref={callBtn} open={open} index={index} onClick={toggle} />}
      </div>
      {phone && mounted && (
        <LiftNav ref={lift} index={index} button={callBtn} onFade={onFade} onClosed={onClosed} />
      )}
    </header>
  );
}
