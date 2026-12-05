"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { hero, tape } from "@/content/hero";
import { sections } from "@/content/nav";
import { contact, RESUME_URL } from "@/content/contact";
import { Panel } from "@/components/comic/Panel";
import { PanelGrid } from "@/components/comic/PanelGrid";
import { Caption } from "@/components/comic/Caption";
import { CoverCity, BtsTrack, InkFilter } from "@/components/comic/CoverCity";
import { useComicReveal } from "@/components/motion/useComicReveal";

/** Tape line reused as the BTS panel caption (no new copy). */
const BTS_CAPTION = tape[6];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [note, setNote] = useState("");
  useComicReveal(root, { immediate: true, instantSkip: true });

  return (
    <section className="hero cx-hero" id="hero" aria-labelledby="name" ref={root}>
      <InkFilter />
      <div className="wrap">
        <PanelGrid className="cover-grid">
          {/* 1 · cover art */}
          <Panel as="figure" ground="bg" rain halftone className="cv-art" span={{ col: "1 / 8", row: "1 / span 2" }}>
            <div className="cp-fill cv-scene" aria-hidden="true">
              <CoverCity />
            </div>
            <div className="cp-fill cv-stage">
              <Image
                className="cv-photo"
                src={hero.portrait.webp}
                width={hero.portrait.width}
                height={hero.portrait.height}
                alt={hero.portrait.alt}
                sizes="(max-width: 820px) 92vw, 560px"
                preload
              />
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
              <a className="cta" href={hero.cta.href}>
                {hero.cta.label}
                <i aria-hidden="true">→</i>
              </a>
              <a
                className="cv-resume"
                href={RESUME_URL || "#contact"}
                {...(RESUME_URL ? { download: "Wunna-Aung-Resume.pdf", target: "_blank", rel: "noopener" } : {})}
                onClick={(e) => {
                  if (RESUME_URL) return;
                  e.preventDefault();
                  setNote(contact.resume.missing);
                }}
              >
                {contact.resume.label}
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
            <Caption>{BTS_CAPTION}</Caption>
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
