"use client";

import { useRef } from "react";
import { about } from "@/content/about";
import { SectionHead } from "@/components/ui/SectionHead";
import { useReveal } from "@/components/motion/useReveal";

export default function About() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  const g = about.glance;

  return (
    <section className="sec" id="about" aria-labelledby="about-h" ref={root}>
      <div className="wrap">
        <div className="ab">
          <SectionHead eyebrow={about.eyebrow} title={about.title} id="about-h" className="ab-head" draw={false}
            after={
              <p className="ab-deg">
                <span className="ab-rule" aria-hidden="true" />
                <span>{about.degree}</span>
              </p>
            }
          >
            <span className="ab-sub">{about.sub}</span>
          </SectionHead>
          <div className="bio ab-bio rv">
            <p className="lede">{about.lede}</p>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <aside className="glance rv" aria-label={g.title}>
            <div className="gl-top">
              <span className="lbl">{g.title}</span>
              <span className="lbl gl-no">{g.fileNo}</span>
            </div>
            <dl className="gl-grid">
              {g.rows.map((r) => (
                <div key={r.label}>
                  <dt className="lbl">{r.label}</dt>
                  <dd>
                    {r.value}
                    {"note" in r && <small>{r.note}</small>}
                  </dd>
                </div>
              ))}
              <div className="gl-wide">
                <dt className="lbl">Certifications</dt>
                <dd>
                  <ul>
                    {g.certs.map((c) => (
                      <li key={c.name}>
                        {c.name}
                        <small>{c.by}</small>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
