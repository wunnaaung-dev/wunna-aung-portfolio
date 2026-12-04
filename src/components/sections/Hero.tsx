"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, motionOK } from "@/lib/gsap";
import { hero, tape } from "@/content/hero";
import { Typed } from "@/components/ui/Typed";

const EASE = "power3.out";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      if (!motionOK() || html.classList.contains("hero-instant")) return;
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ defaults: { ease: EASE } });

      // typewriter lines (dossier, role)
      const type = (sel: string, t0: number, step: number) => {
        const tw = q(sel)[0] as HTMLElement | undefined;
        if (!tw) return;
        const chars = [...tw.querySelectorAll("i")];
        chars.forEach((c, k) => tl.call(() => c.classList.add("on"), [], t0 + k * step));
        tl.call(() => tw.classList.add("done"), [], t0 + chars.length * step);
      };

      // text-bearing beats: all copy readable by ~1.3s (CLAUDE.md §5)
      tl.to(q(".curtain"), { opacity: 0, duration: 0.6, ease: "power1.out" }, 0)
        .to(q(".ltr"), { opacity: 1, y: 0, duration: 0.8, stagger: 0.045 }, 0.15);
      type("#twDossier", 0.1, 0.012);
      type("#twRole", 0.4, 0.02);
      tl.to(q(".rule"), { scaleX: 1, duration: 0.8 }, 0.55)
        .to(q(".sub1"), { opacity: 1, duration: 0.5 }, 0.5)
        .to(q(".sub2"), { opacity: 1, duration: 0.5 }, 0.7)
        .to(q(".hl-line"), { scaleX: 1, duration: 0.5 }, 0.95)
        .to(q(".billing"), { opacity: 1, duration: 0.4, ease: "power1.out" }, 0.75)
        .to(q(".billing dt, .billing dd"), { opacity: 1, y: 0, duration: 0.5, stagger: 0.04 }, 0.78)
        .to(q(".cta"), { opacity: 1, y: 0, duration: 0.6 }, 0.9)
        // ambient beats keep the prototype's slower timing
        .to(q(".np-photo"), { opacity: 1, x: 0, duration: 1.8 }, 1.0)
        .to(q(".np-glow"), { opacity: 1, duration: 1.2, ease: "power1.out" }, 1.6)
        .to(q(".shaft"), { opacity: 1, duration: 3, ease: "power1.out" }, 1.2)
        .to(q(".np-plate"), { opacity: 1, duration: 2.6, ease: "power1.out" }, 1.4)
        .to(q(".tape"), { opacity: 1, y: 0, duration: 1 }, 3.1);

      // first interaction skips ahead (the prototype's hero-fast)
      const evs = ["wheel", "touchstart", "keydown", "mousedown"] as const;
      const skip = () => {
        tl.timeScale(8);
        off();
      };
      const off = () => evs.forEach((ev) => removeEventListener(ev, skip));
      evs.forEach((ev) => addEventListener(ev, skip, { passive: true, once: true }));
      const offTimer = window.setTimeout(off, 3200);
      return () => {
        off();
        clearTimeout(offTimer);
      };
    },
    { scope: root },
  );

  const name = [...hero.first].map((c, i) => ({ c, i })).concat([...hero.last].map((c, i) => ({ c, i: hero.first.length + 1 + i })));

  return (
    <section className="hero" id="hero" aria-labelledby="name" ref={root}>
      <div className="wrap hero-grid">
        <div className="marquee">
          <p className="lbl credit">
            <Typed text={hero.dossier} id="twDossier" />
          </p>
          <h1 className="name" id="name" aria-label={`${hero.first} ${hero.last}`}>
            <span className="nl">
              {name.slice(0, hero.first.length).map(({ c, i }) => (
                <span className="ltr" aria-hidden="true" key={i}>{c}</span>
              ))}
            </span>
            <span className="nl nl2">
              {name.slice(hero.first.length).map(({ c, i }) => (
                <span className="ltr" aria-hidden="true" key={i}>{c}</span>
              ))}
            </span>
          </h1>
        </div>

        <div className="hero-copy">
          <p className="role">
            <span>
              <Typed text={hero.role} id="twRole" />
            </span>
            <span className="rule" aria-hidden="true" />
          </p>
          <p className="logline">
            <span className="sub sub1">
              {hero.logline.before}
              <span className="hl">
                {hero.logline.highlight}
                <span className="hl-line" aria-hidden="true" />
              </span>
              {hero.logline.after}
            </span>{" "}
            <span className="sub sub2">{hero.logline.second}</span>
          </p>
          <dl className="billing">
            {hero.billing.map((b) => (
              <div key={b.label}>
                <dt className="lbl">{b.label}</dt>
                <dd>{b.value}</dd>
              </div>
            ))}
          </dl>
          <a className="cta" href={hero.cta.href}>
            {hero.cta.label}
            <i aria-hidden="true">→</i>
          </a>
        </div>

        <figure className="noir">
          <div className="np-stage">
            <Image
              className="np-photo"
              src={hero.portrait.webp}
              width={hero.portrait.width}
              height={hero.portrait.height}
              alt={hero.portrait.alt}
              sizes="(max-width: 860px) 420px, 460px"
              preload
            />
            <div className="np-glow" aria-hidden="true" />
            <div className="np-grain" aria-hidden="true" />
          </div>
          <figcaption>
            <span className="lbl np-plate">{hero.plate}</span>
          </figcaption>
        </figure>
      </div>

      <div className="fog" aria-hidden="true">
        <span className="shaft" />
        <i />
        <i />
        <i />
      </div>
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
      <div className="curtain" aria-hidden="true" />
    </section>
  );
}
