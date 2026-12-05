"use client";

import { useEffect, useImperativeHandle, useRef, useState, type MouseEvent, type Ref, type RefObject } from "react";
import type Lenis from "lenis";
import { chapters } from "@/content/nav";
import { gsap, useGSAP } from "@/lib/gsap";
import { scrollToEl } from "@/components/motion/SmoothScroll";
import NavClock from "@/components/ui/NavClock";
import LiftDial, { needleAngle, NEEDLE_ORIGIN } from "@/components/ui/LiftDial";
import { prime, useLiftSound } from "@/lib/liftSound";

export type LiftNavHandle = { close: () => void };

const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;
const DOORS = { duration: 0.6, ease: "power3.inOut" } as const;

/**
 * Phone navigation (≤860px) as a 1920s lift: doors part on a floor indicator, the floor buttons are the
 * chapters. Mounted only while open. The nav bar stays above it so the call button keeps working.
 */
export default function LiftNav({
  index,
  button,
  onFade,
  onClosed,
  ref,
}: {
  /** active chapter from the section tracker (-1 = hero) */
  index: number;
  button: RefObject<HTMLButtonElement | null>;
  /** the dialog starts fading: the call button morphs back */
  onFade: () => void;
  /** the dialog is gone: unmount it */
  onClosed: () => void;
  ref: Ref<LiftNavHandle>;
}) {
  const root = useRef<HTMLDivElement>(null);
  const needle = useRef<SVGGElement>(null);
  const busy = useRef(true);
  const reduce = useRef(false);
  // timelines started from handlers (outside the useGSAP context): killed on unmount
  const anim = useRef<gsap.core.Timeline | null>(null);
  const swing = useRef<gsap.core.Tween | null>(null);
  const [floor, setFloor] = useState(index);
  const [dir, setDir] = useState<"up" | "down" | null>(null);
  const sound = useLiftSound();

  const focusFloor = () =>
    root.current?.querySelectorAll<HTMLElement>(".lift-floor")[Math.max(0, index)]?.focus({ preventScroll: true });

  // open: dialog in (0.15s) with doors closed, then the doors part (0.6s)
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.set(needle.current, { rotation: needleAngle(index), svgOrigin: NEEDLE_ORIGIN });
      const mm = gsap.matchMedia();
      mm.add({ reduce: "(prefers-reduced-motion: reduce)", ok: "(prefers-reduced-motion: no-preference)" }, (ctx) => {
        reduce.current = !!ctx.conditions?.reduce;
      });
      if (reduce.current) {
        gsap.set(root.current, { autoAlpha: 1 });
        gsap.set(q(".lift-door"), { display: "none" });
        busy.current = false;
        focusFloor();
        return;
      }
      gsap
        .timeline({ onComplete: () => void (busy.current = false) })
        .fromTo(root.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15, ease: "power1.out" })
        .call(focusFloor)
        .call(() => sound.rumble(0.6, false))
        .to(q(".lift-door--l"), { xPercent: -101, ...DOORS })
        .to(q(".lift-door--r"), { xPercent: 101, ...DOORS }, "<");
    },
    { scope: root },
  );

  /**
   * doors shut (unless reduced) → dialog fades → unmount; `between` runs behind the closed doors.
   * `arrive`: a floor change — the bell rings as the dialog fades onto the new section.
   */
  const shut = (delay: number, between?: () => void, arrive?: { up: boolean }) => {
    const q = gsap.utils.selector(root);
    const bell = () => arrive && sound.ding(arrive.up);
    if (reduce.current) {
      between?.();
      bell();
      onFade();
      onClosed();
      return;
    }
    anim.current = gsap
      .timeline({ delay, onComplete: onClosed })
      .call(() => sound.rumble(0.6, true))
      .to(q(".lift-door"), { xPercent: 0, ...DOORS })
      .call(() => between?.())
      .call(() => (bell(), onFade()), [], "+=0.05")
      .to(root.current, { autoAlpha: 0, duration: 0.3, ease: "power1.out" }, "<");
  };

  const close = () => {
    prime();
    if (busy.current) return;
    busy.current = true;
    shut(0);
  };
  useImperativeHandle(ref, () => ({ close }));

  const ride = (e: MouseEvent<HTMLAnchorElement>, i: number) => {
    // middle / modified clicks keep the real anchor behaviour
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    prime();
    if (busy.current) return;
    sound.click();
    if (i === floor) return close();
    busy.current = true;
    const up = i > floor; // from the hero (-1) every floor is up
    setDir(up ? "up" : "down");
    setFloor(i);

    const { id, href } = chapters[i];
    const land = () => {
      document.documentElement.classList.remove("menu-open");
      lenis()?.start();
      scrollToEl(document.getElementById(id), { immediate: true });
      history.replaceState(null, "", href);
    };
    if (reduce.current) {
      gsap.set(needle.current, { rotation: needleAngle(i), svgOrigin: NEEDLE_ORIGIN });
      shut(0, land, { up });
      return;
    }
    let mark = Math.round((needleAngle(floor) + 90) / 36);
    swing.current = gsap.to(needle.current, {
      rotation: needleAngle(i),
      svgOrigin: NEEDLE_ORIGIN,
      duration: 0.85,
      ease: "back.out(1.9)",
      // a tick each time the needle passes a numeral (overshoot included)
      onUpdate: () => {
        const k = Math.round(((gsap.getProperty(needle.current, "rotation") as number) + 90) / 36);
        if (k !== mark) {
          mark = k;
          sound.tick();
        }
      },
      onComplete: () => setDir(null),
    });
    shut(1, land, { up });
  };

  // scroll lock, inert page, focus trap, Esc
  useEffect(() => {
    const html = document.documentElement;
    const others = [...document.querySelectorAll<HTMLElement>("main, footer, .pmap, .skip")];
    html.classList.add("menu-open");
    lenis()?.stop();
    others.forEach((el) => (el.inert = true));

    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !root.current || !button.current) return;
      const items = [button.current, ...root.current.querySelectorAll<HTMLElement>("button, a")];
      const first = items[0], last = items[items.length - 1];
      const at = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && at <= 0) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (at === -1 || at === items.length - 1)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      html.classList.remove("menu-open");
      others.forEach((el) => (el.inert = false));
      anim.current?.kill();
      swing.current?.kill();
      lenis()?.start();
    };
    // mount/unmount only: the dialog lives exactly as long as it is open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cur = floor >= 0 ? chapters[floor].n : "–";
  return (
    <div className="lift" id="liftNav" role="dialog" aria-modal="true" aria-label="Site navigation" ref={root}>
      <div className="lift-body">
        <div className="lift-head">
          <button
            type="button"
            className="lift-sound"
            aria-pressed={!sound.enabled}
            aria-label={sound.enabled ? "Mute sound" : "Turn sound on"}
            onClick={sound.toggle}
          >
            <SoundIcon on={sound.enabled} />
          </button>
          <LiftDial index={floor} needleRef={needle} />
          <div className="lift-readout" aria-hidden="true">
            <svg className={`lift-caret${dir === "up" ? " on" : ""}`} viewBox="0 0 10 6" width={10} height={6}>
              <path d="M5 0L10 6H0Z" />
            </svg>
            <span className="lbl">Floor</span>
            <b>{cur}</b>
            <svg className={`lift-caret${dir === "down" ? " on" : ""}`} viewBox="0 0 10 6" width={10} height={6}>
              <path d="M5 6L10 0H0Z" />
            </svg>
          </div>
        </div>
        <nav className="lift-floors" aria-label="Chapters">
          {chapters.map((c, i) => {
            const on = i === floor;
            return (
              <a
                key={c.id}
                href={c.href}
                className={`lift-floor${on ? " on" : ""}`}
                aria-current={on ? "true" : undefined}
                aria-label={`Chapter ${c.n}, ${c.title}, ${c.label}`}
                onClick={(e) => ride(e, i)}
              >
                <span className="lf-key">{c.n}</span>
                <span className={`lf-title${"mono" in c && c.mono ? " mono" : ""}`}>{c.title}</span>
                <span className="lf-label">{on ? "On file" : c.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
      <div className="lift-foot">
        <span>No. 1999</span>
        <NavClock />
      </div>
      <div className="lift-door lift-door--l" aria-hidden="true" />
      <div className="lift-door lift-door--r" aria-hidden="true" />
    </div>
  );
}

/** Tabler icons `volume` / `volume-off` (MIT). */
function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true">
      {on ? (
        <>
          <path d="M15 8a5 5 0 0 1 0 8" />
          <path d="M17.7 5a9 9 0 0 1 0 14" />
          <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5" />
        </>
      ) : (
        <>
          <path d="M15 8a5 5 0 0 1 1.912 4.934m-1.377 2.602a5 5 0 0 1 -.535 .464" />
          <path d="M17.7 5a9 9 0 0 1 2.362 11.086m-1.676 2.299a9 9 0 0 1 -.686 .615" />
          <path d="M9.069 5.054l.431 -.554a.8 .8 0 0 1 1.5 .5v2m0 4v8a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l1.294 -1.664" />
          <path d="M3 3l18 18" />
        </>
      )}
    </svg>
  );
}
