"use client";

import { useRef, useState } from "react";
import { hero, tape } from "@/content/hero";
import { sections } from "@/content/nav";
import { contact, RESUME_URL } from "@/content/contact";
import { Panel } from "@/components/comic/Panel";
import { PanelGrid } from "@/components/comic/PanelGrid";
import { Caption } from "@/components/comic/Caption";
import { BtsTrack } from "@/components/comic/BtsTrack";
import { PortraitImage } from "@/components/portrait/PortraitImage";
import { useComicReveal } from "@/components/motion/useComicReveal";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [note, setNote] = useState("");
  useComicReveal(root, { immediate: true, instantSkip: true });

  // Director's Cut portrait entry: fades in + slides 14px at 1.0s (after the 0.5s panel wipe)
  useGSAP(
    () => {
      if (!motionOK() || document.documentElement.classList.contains("hero-instant")) return;
      const q = gsap.utils.selector(root);
      gsap
        .timeline()
        .to(q(".pt-photo"), { opacity: 1, x: 0, duration: 1.8, ease: "power3.out" }, 1.0)
        .to(q(".pt-glow"), { opacity: 1, duration: 1.2, ease: "power1.out" }, 1.6);
    },
    { scope: root },
  );

  return (
    <section className="hero cx-hero" id="hero" aria-labelledby="name" ref={root}>
      <div className="wrap">
        <PanelGrid className="cover-grid">
          {/* 1 · cover art */}
          <Panel as="figure" ground="bg" className="cv-art" span={{ col: "1 / 8", row: "1 / span 2" }}>
            <div className="cp-fill cv-stage">
              <PortraitImage sizes="(max-width: 820px) 92vw, 760px" />
              <div className="cv-fade" aria-hidden="true" />
            </div>
            <Caption>{hero.dossier}</Caption>
            <figcaption className="lbl cv-plate">{hero.plate}</figcaption>
          </Panel>

          {/* 2 · title */}
          <Panel className="cv-title" span={{ col: "8 / 13", row: "1" }}>
            <h1 className="name" id="name" aria-label={`${hero.first} ${hero.last}`}>
              <span className="nl" aria-hidden="true">{hero.first}</span>
              <span className="nl nl2" aria-hidden="true">{hero.last}</span>
            </h1>
            <p className="role">
              <span>{hero.role}</span>
              <span className="rule" aria-hidden="true" />
            </p>
            <p className="logline">
              {hero.logline.before}
              <span className="hl">{hero.logline.highlight}</span>
              {hero.logline.after} {hero.logline.second}
            </p>
            <dl className="billing">
              {hero.billing.map((b) => (
                <div key={b.label}>
                  <dt className="lbl">{b.label}</dt>
                  <dd>{b.value}</dd>
                </div>
              ))}
            </dl>
            <div className="cv-actions">
              <a
                className="cc-resume cv-resume"
                href={RESUME_URL || "#contact"}
                {...(RESUME_URL ? { download: "Wunna-Aung-Resume.pdf", target: "_blank", rel: "noopener" } : {})}
                onClick={(e) => {
                  if (RESUME_URL) return;
                  e.preventDefault();
                  setNote(contact.resume.missing);
                }}
              >
                <span className="ic" aria-hidden="true">↓</span>
                <span>
                  <b>{contact.resume.label}</b>
                  <small>{contact.resume.sub}</small>
                </span>
              </a>
              <a className="cta cta-2" href={hero.cta.href}>
                {hero.cta.label}
                <i aria-hidden="true">→</i>
              </a>
            </div>
            <p className="lbl cv-note" role="status">
              {note}
            </p>
          </Panel>

          {/* 3 · BTS */}
          <Panel ground="bg" rain className="cv-bts" span={{ col: "8 / 11", row: "2" }}>
            <div className="cp-fill" aria-hidden="true">
              <svg className="bts-mini" viewBox="300 110 760 240" preserveAspectRatio="xMidYMid slice" focusable="false">
                <BtsTrack y={262} />
              </svg>
            </div>
            <p className="sfx" aria-hidden="true">Klak—klak</p>
            <Caption>{hero.btsCaption}</Caption>
          </Panel>

          {/* 4 · contents */}
          <Panel ground="paper" halftone className="cv-contents" span={{ col: "11 / 13", row: "2" }}>
            <nav aria-label="Contents">
              <p className="lbl cv-ct">Contents</p>
              <ol>
                {sections
                  .filter((s) => s.id !== "hero")
                  .map((s, k) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`}>
                        <span className="n" aria-hidden="true">{k + 1}</span>
                        {s.label}
                      </a>
                    </li>
                  ))}
              </ol>
            </nav>
          </Panel>

          {/* 5 · wire */}
          <Panel ground="bg" className="cv-wire" span={{ col: "1 / 13", row: "3" }}>
            <div className="tape" role="marquee" aria-label={`Wire: ${tape.join(". ")}.`}>
              <span className="tp-tag lbl" aria-hidden="true">
                <i />
                Wire
              </span>
              <div className="tp-win" aria-hidden="true">
                <div className="tp-track">
                  {[0, 1].map((run) => (
                    <div className="tp-run" key={run}>
                      {tape.map((line) => (
                        <span key={line} style={{ display: "contents" }}>
                          <span className="tp-item">{line}</span>
                          <b className="tp-stop">Stop</b>
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Panel>
        </PanelGrid>
      </div>
    </section>
  );
}
