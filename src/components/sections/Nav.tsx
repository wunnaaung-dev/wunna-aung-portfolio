"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ScrollTrigger } from "@/lib/gsap";
import { sections, type SectionId } from "@/content/nav";
import NavClock from "@/components/ui/NavClock";
import MobileMenu from "@/components/ui/MobileMenu";

export default function Nav() {
  const [active, setActive] = useState<SectionId>("hero");
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const triggers = sections.map(({ id }) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => self.isActive && setActive(id),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <header className={`nav${open ? " is-open" : ""}`}>
      <div className="wrap nav-in">
        <a className="brand" href="#top" aria-label="Wunna Aung, back to top" onClick={close}>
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
        <button
          ref={menuBtn}
          type="button"
          className="nav-menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="nm-label">{open ? "Close" : "Menu"}</span>
          <span className={`nm-icon${open ? " x" : ""}`} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>
      <MobileMenu open={open} active={active} onClose={close} button={menuBtn} />
    </header>
  );
}
