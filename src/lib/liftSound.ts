"use client";

import { useSyncExternalStore } from "react";

/**
 * Synthesized lift sounds (Web Audio only — no files, no dependency).
 * The AudioContext is created lazily inside the visitor's first gesture (`prime()`), never on load,
 * suspended on pagehide and resumed on the next gesture. Every sound is a no-op when muted or unsupported.
 */

const KEY = "wa-sound";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let white: AudioBuffer | null = null;
let brown: AudioBuffer | null = null;
let enabled: boolean | null = null;
const listeners = new Set<() => void>();

function readEnabled() {
  if (enabled === null) {
    try {
      enabled = localStorage.getItem(KEY) !== "off";
    } catch {
      enabled = true;
    }
  }
  return enabled;
}

/** Create / resume the context. Call only from a user gesture handler. */
export function prime() {
  if (typeof window === "undefined" || !readEnabled()) return;
  if (!ctx) {
    const AC =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    try {
      ctx = new AC();
    } catch {
      ctx = null;
      return;
    }
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
    addEventListener("pagehide", () => void ctx?.suspend().catch(() => {}));
  }
  if (ctx.state === "suspended") void ctx.resume().catch(() => {});
}

const ready = () => (readEnabled() && ctx && master && ctx.state !== "closed" ? ctx : null);

function noise(c: AudioContext, kind: "white" | "brown") {
  if (kind === "white" && white) return white;
  if (kind === "brown" && brown) return brown;
  const len = Math.ceil(c.sampleRate * (kind === "white" ? 0.1 : 2));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  let l = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    if (kind === "white") d[i] = w;
    else {
      l = (l + 0.02 * w) / 1.02;
      d[i] = l * 3.5;
    }
  }
  return kind === "white" ? (white = buf) : (brown = buf);
}

/** Disconnect a source's chain once it has played out. */
const tidy = (src: AudioScheduledSourceNode, ...nodes: AudioNode[]) => {
  src.onended = () => [src, ...nodes].forEach((n) => n.disconnect());
};

function burst(freq: number, peak: number, dur: number) {
  const c = ready();
  if (!c) return;
  const t = c.currentTime;
  const src = c.createBufferSource();
  src.buffer = noise(c, "white");
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = freq;
  bp.Q.value = 2;
  const g = c.createGain();
  g.gain.setValueAtTime(peak, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(bp).connect(g).connect(master!);
  src.start(t);
  src.stop(t + dur + 0.01);
  tidy(src, bp, g);
}

/** Brass button press. */
export const click = () => burst(2400, 0.22, 0.035);
/** Needle passing a numeral. */
export const tick = () => burst(3200, 0.07, 0.02);

/** Door slide (brown-noise rumble); `withThunk` adds the doors meeting. */
export function rumble(duration = 0.6, withThunk = false) {
  const c = ready();
  if (!c) return;
  const t = c.currentTime;
  const src = c.createBufferSource();
  src.buffer = noise(c, "brown");
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 380;
  const g = c.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.2, t + 0.12);
  g.gain.linearRampToValueAtTime(0.15, t + Math.max(0.13, duration - 0.1));
  g.gain.linearRampToValueAtTime(0, t + duration);
  src.connect(lp).connect(g).connect(master!);
  src.start(t);
  src.stop(t + duration + 0.02);
  tidy(src, lp, g);

  if (!withThunk) return;
  const s = t + Math.max(0, duration - 0.04);
  const osc = c.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(110, s);
  osc.frequency.exponentialRampToValueAtTime(55, s + 0.16);
  const tg = c.createGain();
  tg.gain.setValueAtTime(0.28, s);
  tg.gain.exponentialRampToValueAtTime(0.001, s + 0.2);
  osc.connect(tg).connect(master!);
  osc.start(s);
  osc.stop(s + 0.22);
  tidy(osc, tg);
}

const PARTIALS: ReadonlyArray<readonly [ratio: number, amp: number, decay: number]> = [
  [1, 1, 1.9],
  [2.76, 0.42, 1.1],
  [5.4, 0.2, 0.6],
  [8.93, 0.09, 0.35],
];

function bell(c: AudioContext, t: number, f: number, g: number) {
  const out = c.createGain();
  out.gain.value = g;
  out.connect(master!);
  let left = PARTIALS.length;
  for (const [ratio, amp, decay] of PARTIALS) {
    const osc = c.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f * ratio;
    const pg = c.createGain();
    pg.gain.setValueAtTime(0, t);
    pg.gain.linearRampToValueAtTime(amp, t + 0.004);
    pg.gain.exponentialRampToValueAtTime(0.0001, t + 0.004 + decay);
    osc.connect(pg).connect(out);
    osc.start(t);
    osc.stop(t + 0.004 + decay + 0.02);
    osc.onended = () => {
      osc.disconnect();
      pg.disconnect();
      if (--left === 0) out.disconnect();
    };
  }
}

/** Arrival bell: one E6 going up, E6–C6 "ding–dong" going down. */
export function ding(up: boolean) {
  const c = ready();
  if (!c) return;
  const t = c.currentTime;
  if (up) bell(c, t, 1318.5, 0.16);
  else {
    bell(c, t, 1318.5, 0.14);
    bell(c, t + 0.42, 1046.5, 0.14);
  }
}

export function setEnabled(on: boolean) {
  enabled = on;
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {}
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

export function useLiftSound() {
  const on = useSyncExternalStore(subscribe, readEnabled, () => true);
  const toggle = () => {
    const next = !readEnabled();
    setEnabled(next);
    if (next) {
      prime();
      click();
    }
  };
  return { enabled: on, toggle, click, tick, rumble, ding };
}
