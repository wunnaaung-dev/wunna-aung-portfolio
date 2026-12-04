"use client";

import { useRef } from "react";
import { ScrollTrigger, useGSAP, motionOK } from "@/lib/gsap";
import { experience, experienceHead } from "@/content/experience";
import { SectionHead } from "@/components/ui/SectionHead";
import { Typed } from "@/components/ui/Typed";
import { useReveal } from "@/components/motion/useReveal";

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  // the rail draws with scroll; nodes ignite as the rail reaches them
  useGSAP(
    () => {
      const xp = root.current?.querySelector<HTMLElement>(".xp");
      if (!xp || !motionOK()) return;
      const items = [...xp.querySelectorAll<HTMLElement>(".xp-item")];
      ScrollTrigger.create({
        trigger: xp,
        start: "top 62%",
        end: "bottom 62%",
        onUpdate: (self) => {
          const f = self.progress;
          xp.style.setProperty("--xp", f.toFixed(3));
          const reach = f * xp.offsetHeight;
          items.forEach((it) => it.classList.toggle("lit", it.offsetTop + 40 <= reach));
        },
      });
    },
    { scope: root },
  );

  return (
    <section className="sec xp-sec" id="experience" aria-labelledby="experience-h" ref={root}>
      <div className="wrap">
        <SectionHead eyebrow={experienceHead.eyebrow} title={experienceHead.title} id="experience-h" />
        <ol className="xp">
          {experience.map((x) => (
            <li className="xp-item rv" key={x.rec}>
              <span className="xp-node" aria-hidden="true" />
              <article className="xp-card">
                <div className="xp-top">
                  <div>
                    <p className="lbl xp-rec">
                      <Typed text={x.rec} />
                    </p>
                    <h3>{x.role}</h3>
                    <p className="xp-co">
                      {x.company} <span>{x.note}</span>
                    </p>
                  </div>
                  <span className="xp-badge">
                    <Typed text={x.badge} />
                  </span>
                </div>
                <p className="xp-sum">{x.summary}</p>
                {x.craft && (
                  <ul className="craft">
                    {x.craft.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
