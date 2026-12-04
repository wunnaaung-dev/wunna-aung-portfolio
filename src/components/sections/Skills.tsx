"use client";

import { useRef, type CSSProperties } from "react";
import { skills, skillsHead, skillsFoot, skillsNote } from "@/content/skills";
import { SectionHead } from "@/components/ui/SectionHead";
import { useReveal } from "@/components/motion/useReveal";

export default function Skills() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section className="sec" id="skills" aria-labelledby="skills-h" ref={root}>
      <div className="wrap">
        <SectionHead eyebrow={skillsHead.eyebrow} title={skillsHead.title} id="skills-h" />
        <div className="tally rv">
          <div className="tl-head lbl" aria-hidden="true">
            <span>No.</span>
            <span>Layer</span>
            <span>Stack</span>
          </div>
          <ol className="tl-rows">
            {skills.map((s, r) => (
              <li className="tl-row" style={{ "--r": r } as CSSProperties} key={s.no}>
                <span className="tl-no">{s.no}</span>
                <div className="tl-cat">
                  <h3>{s.title}</h3>
                  <p className="lbl">{s.caption}</p>
                </div>
                <ul className="tl-stack" aria-label={s.title.replace("&", "and")}>
                  {s.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="tl-foot lbl">
            <span>{skillsFoot}</span>
          </div>
          <p className="tl-nb">
            <span className="lbl">N.B.</span>
            <span>{skillsNote}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
