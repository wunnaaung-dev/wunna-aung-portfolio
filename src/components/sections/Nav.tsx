"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ScrollTrigger } from "@/lib/gsap";
import { sections, type SectionId } from "@/content/nav";
import NavClock from "@/components/ui/NavClock";

export default function Nav() {
  const [active, setActive] = useState<SectionId>("hero");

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
    <header className="nav">
      <div className="wrap nav-in">
        <a className="brand" href="#top" aria-label="Wunna Aung, back to top">
          <Image className="mark" src="/nav-logo-84h.png" width={107} height={84} alt="" aria-hidden priority unoptimized />
          <b>
            Wunna <span className="au">Aung</span>
          </b>
        </a>
        <div className="issue">
          <span>Nº 1999</span>
          <NavClock />
        </div>
        <nav className="links" aria-label="Sections">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
