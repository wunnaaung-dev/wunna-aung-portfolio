"use client";

import { useRef } from "react";
import { credentials, certificates, educationHead } from "@/content/education";
import { SectionHead } from "@/components/ui/SectionHead";
import { Typed } from "@/components/ui/Typed";
import { useReveal } from "@/components/motion/useReveal";

export default function Education() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section className="sec" id="education" aria-labelledby="education-h" ref={root}>
      <div className="wrap">
        <SectionHead eyebrow={educationHead.eyebrow} title={educationHead.title} id="education-h" />
        <div className="creds">
          {credentials.map((c) => (
            <article className="cred rv" key={c.no}>
              <div className="cred-top">
                <span className="lbl cred-no">
                  <Typed text={c.no} />
                </span>
                <span className="cred-stamp">
                  <b>{c.stamp.place}</b>
                  <i>{c.stamp.year}</i>
                </span>
              </div>
              <h3>{c.title}</h3>
              <p className="cred-hon">{c.honours}</p>
              <p className="cred-inst">{c.institution}</p>
              <p className="cred-sum">{c.summary}</p>
              <dl className="cred-meta">
                {c.meta.map((m) => (
                  <div key={m.label}>
                    <dt className="lbl">{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <div className="cert rv">
          <div className="cert-head">
            <h3 className="lbl">{certificates.title}</h3>
            <span className="lbl">{String(certificates.rows.length).padStart(2, "0")}</span>
          </div>
          <dl>
            {certificates.rows.map((r) => (
              <div className="row" key={r.issuer}>
                <dt>{r.issuer}</dt>
                <dd>{r.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
