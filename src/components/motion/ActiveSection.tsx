"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { sections, chapters, type SectionId } from "@/content/nav";

type Active = { id: SectionId; /** chapter index: hero = -1, About = 0 … Contact = 5 */ index: number };

const Ctx = createContext<Active>({ id: "hero", index: -1 });

/** The one section tracker (ScrollTrigger): drives the desktop link underline and the phone lift. */
export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<SectionId>("hero");

  useEffect(() => {
    const triggers = sections.map(({ id }) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => self.isActive && setId(id),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  const index = chapters.findIndex((c) => c.id === id);
  return <Ctx.Provider value={{ id, index }}>{children}</Ctx.Provider>;
}

export const useActiveSection = () => useContext(Ctx);
