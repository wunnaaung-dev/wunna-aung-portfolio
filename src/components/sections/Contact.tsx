"use client";

import { useRef, useState } from "react";
import { contact, contactHead, RESUME_URL } from "@/content/contact";
import { SectionHead } from "@/components/ui/SectionHead";
import { useReveal } from "@/components/motion/useReveal";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const mail = useRef<HTMLElement>(null);
  const [copyLabel, setCopyLabel] = useState("Copy email");
  const [note, setNote] = useState("");
  useReveal(root);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyLabel("Copied");
    } catch {
      const r = document.createRange();
      if (mail.current) r.selectNodeContents(mail.current);
      const sel = getSelection();
      sel?.removeAllRanges();
      sel?.addRange(r);
      setCopyLabel("Selected");
    }
    window.setTimeout(() => setCopyLabel("Copy email"), 1600);
  };

  return (
    <section className="sec" id="contact" aria-labelledby="contact-h" ref={root}>
      <div className="wrap">
        <SectionHead eyebrow={contactHead.eyebrow} title={contactHead.title} id="contact-h" />
        <div className="cc-grid">
          <div className="cc-wrap rv">
            <article className="cc" aria-label="Calling card">
              <div className="cc-in">
                <p className="cc-top">
                  {contact.card.top}
                  <span>{contact.card.no}</span>
                </p>
                <p className="cc-name">{contact.card.name}</p>
                <p className="cc-role">{contact.card.role}</p>
                <div className="cc-rule" aria-hidden="true">
                  <i />
                </div>
                <p className="cc-line">{contact.card.line}</p>
                <p className="cc-mail">
                  <code ref={mail}>{contact.email}</code>
                </p>
              </div>
              <span className="seal" aria-hidden="true">W</span>
            </article>
          </div>

          <div className="cc-side rv">
            <div>
              <a
                className="cc-resume"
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
              <p className="cc-note lbl" role="status" style={{ marginTop: 12 }}>
                {note}
              </p>
            </div>
            <div className="cc-actions">
              <button type="button" onClick={copy}>
                {copyLabel}
              </button>
              {contact.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
