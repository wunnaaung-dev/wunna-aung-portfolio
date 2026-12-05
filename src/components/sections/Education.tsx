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
              <div className="cred-row">
                <dl className="cred-meta">
                  {c.meta.map((m) => (
                    <div key={m.label}>
                      <dt className="lbl">{m.label}</dt>
                      <dd>{m.value}</dd>
                    </div>
                  ))}
                </dl>
                {c.verifyUrl && (
                  <a className="cred-verify" href={c.verifyUrl} target="_blank" rel="noopener noreferrer" aria-label={c.verifyLabel}>
                    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                      <path d="M8 1.5 2.5 3.5v4c0 3.2 2.3 5.9 5.5 7 3.2-1.1 5.5-3.8 5.5-7v-4Z" />
                      <path d="m5.5 8 1.8 1.8L10.8 6.3" />
                    </svg>
                    Verify degree <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="cert rv">
          <div className="cert-head">
            <h3 className="lbl">{certificates.title}</h3>
            <span className="lbl">{String(certificates.rows.length).padStart(2, "0")}</span>
          </div>
          <div className="cert-cols lbl" aria-hidden="true">
            <span>Issuer</span>
            <span>Certificate</span>
            <span>Verification</span>
          </div>
          <dl>
            {certificates.rows.map((r) => (
              <div className="row" key={r.issuer}>
                <dt>{r.issuer}</dt>
                <dd>{r.detail}</dd>
                <dd className="cert-v">
                  <a href={r.verifyUrl} target="_blank" rel="noopener noreferrer" aria-label={r.verifyLabel}>
                    <span className="cert-v-t">
                      Verify <span aria-hidden="true">↗</span>
                    </span>
                    <span className="cert-v-s">via {r.verifySource}</span>
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
