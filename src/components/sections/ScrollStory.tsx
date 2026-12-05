"use client";

import { useRef, type CSSProperties } from "react";
import { gsap, ScrollTrigger, useGSAP, motionOK } from "@/lib/gsap";
import * as D from "./scene-data";

const iv = (k: number, n: number) => ({ "--i": (k / (n - 1)).toFixed(3) }) as CSSProperties;
/** pillars stagger by their raw index (90ms each, scene.css) */
const pv = (k: number) => ({ "--k": k }) as CSSProperties;

/**
 * Total scroll the scene occupies, in vh: its own 100vh plus the pinned distance.
 * The only knob for "how long the city takes"; every stage below is a fraction of pin progress.
 * Fed to scene.css as --scene-vh / --scene-vh-phone (the sticky pin's track height).
 */
const SCENE_VH = 420;
const SCENE_VH_PHONE = 320; // below 820px a long pin feels heavier on touch

/** stage thresholds on pin progress p; after S4 the city holds until About's top starts the fade */
const S2 = 0.16, S3 = 0.34, S4 = 0.52;

/**
 * The one fade rule: About's top (aw) drives it. #about.gate overlaps the scene's last viewport
 * (margin-top: -100svh), so About cross-fades in over the dissolving city; never an empty screen.
 */
const FADE_AT = 110; // px: aw where the city is fully gone
const SHOW_IN = 0.25, SHOW_OUT = 0.4; // .show hysteresis on fade

function Windows({ list }: { list: D.Win[] }) {
  return (
    <g className="wins">
      {list.map((w, k) => (
        <rect
          key={k}
          x={w.x}
          y={w.y}
          width={2.4}
          height={3.4}
          className={`${w.cool ? "c" : "w"}${w.flick !== undefined ? " fl" : ""}`}
          style={w.flick !== undefined ? { animationDelay: `${w.flick}s` } : undefined}
        />
      ))}
    </g>
  );
}

function Car({ len = 46 }: { len?: number }) {
  return (
    <>
      <path d={`M0 0V-6Q0 -8 3 -8H10L16 -13H30L36 -8H${len - 4}Q${len} -8 ${len} -5V0Z`} />
      <circle cx={10} cy={0} r={2.6} />
      <circle cx={len - 9} cy={0} r={2.6} />
    </>
  );
}

const MOTO_BASE = (
  <>
    <path d="M1.5 -3.4Q2 -6.2 5 -6.4H12L16 -7.6Q19 -8 20.5 -5L21.5 -3Z" />
    <path d="M19.6 0L17.6 -9.2L18.7 -9.4L20.7 -0.3Z" />
    <circle cx={4} cy={0} r={2.6} />
    <circle cx={20} cy={0} r={2.6} />
    <path d="M8 -6L12 -6L15.2 -13.2L11 -14.2Z" />
    <circle cx={13.8} cy={-16.4} r={2.3} />
    <path d="M13.4 -12.6L19 -9.8L18.5 -8.8L12.9 -11.4Z" />
    <path d="M8.6 -6.2L14.2 -4.8L13.6 -1L12.2 -1L12.5 -3.8L8.2 -4.6Z" />
  </>
);

type Kind = "car" | "taxi" | "tuk" | "bus" | "moto" | "moto2";
const FRONT: Record<Kind, number> = { car: 46, taxi: 48, tuk: 33, bus: 92, moto: 22, moto2: 22 };

function Vehicle({ kind, dir, dur, del }: { kind: Kind; dir: "e" | "w"; dur: number; del: number }) {
  const f = FRONT[kind];
  const moto = kind === "moto" || kind === "moto2";
  return (
    <g className={`veh ${dir}${moto ? " moto" : ""}`} style={{ "--dur": `${dur}s`, "--del": `${del}s` } as CSSProperties}>
      <g className="vb">
        {moto ? (
          <>
            <rect className="tl" x={0} y={-5.6} width={1.8} height={1.8} />
            <rect className="trail" x={-40} y={-5.2} width={40} height={1.2} />
          </>
        ) : (
          <>
            <rect className="tl" x={-1} y={-7} width={2.4} height={2.4} />
            <rect className="trail" x={-70} y={-6.6} width={70} height={1.6} />
          </>
        )}
        <g className="body">
          {kind === "car" && <Car />}
          {kind === "taxi" && (
            <>
              <path d="M0 0V-6Q0 -8 3 -8H11L17 -13H31L37 -8H44Q48 -8 48 -5V0Z" />
              <rect x={20} y={-16} width={8} height={3} className="sign" />
              <circle cx={11} cy={0} r={2.6} />
              <circle cx={39} cy={0} r={2.6} />
            </>
          )}
          {kind === "tuk" && (
            <>
              <path d="M0 0V-9Q0 -15 7 -15H24Q28 -15 29 -11L33 -3V0Z" />
              <path d="M3 -15H26" className="canopy" />
              <circle cx={6} cy={0} r={2.4} />
              <circle cx={29} cy={0} r={2.4} />
            </>
          )}
          {kind === "bus" && (
            <>
              <rect x={0} y={-18} width={92} height={17} rx={3} />
              <g className="bwin">
                {[8, 24, 40, 56, 72].map((x) => (
                  <rect key={x} x={x} y={-15} width={12} height={6} />
                ))}
              </g>
              <circle cx={16} cy={0} r={3} />
              <circle cx={76} cy={0} r={3} />
            </>
          )}
          {kind === "moto" && (
            <>
              {MOTO_BASE}
              <path className="vest" d="M8.9 -6.6L11.7 -6.6L14.4 -12.6L11.4 -13.4Z" />
            </>
          )}
          {kind === "moto2" && (
            <>
              {MOTO_BASE}
              <path d="M3.6 -6L7.2 -6L9.4 -12.6L5.8 -13.4Z" />
              <circle cx={8.4} cy={-15.6} r={2.1} />
              <path d="M4 -6L7.8 -4.8L7.2 -1.4L6 -1.4L6.3 -3.8L3.6 -4.8Z" />
            </>
          )}
        </g>
        {moto ? (
          <>
            <path className="beam-l" d="M22 -6L50 -9V0L22 -4Z" />
            <circle className="hl" cx={21.6} cy={-5.6} r={1.2} />
          </>
        ) : (
          <>
            <path className="beam-l" d={`M${f} -6L${f + 42} -11V1L${f} -3Z`} />
            <circle className="hl" cx={f} cy={-5} r={1.5} />
          </>
        )}
      </g>
    </g>
  );
}

const CAR = (x: number) => (
  <g transform={`translate(${x} 0)`} key={x}>
    <rect x={0} y={270} width={128} height={26} rx={3} />
    <path d="M0 271.5H128" className="roof" />
    <g className="win">
      {[10, 28, 46, 76, 94, 112].map((wx) => (
        <rect key={wx} x={wx} y={277} width={13} height={7} rx={1} />
      ))}
    </g>
    <path d="M62 274V296M66 274V296" className="door" />
    <rect x={14} y={296} width={18} height={4} />
    <rect x={96} y={296} width={18} height={4} />
  </g>
);
const NOSE = (
  <g transform="translate(393 0)">
    <path d="M0 296V273Q0 270 3 270H112Q130 270 140 283L144 296Z" />
    <path d="M3 271.5H112Q128 271.5 137 282" className="roof" />
    <path d="M118 276L134 286" className="win-line" />
    <g className="win">
      {[10, 28, 58, 76, 94].map((wx) => (
        <rect key={wx} x={wx} y={277} width={13} height={7} rx={1} />
      ))}
    </g>
    <rect x={14} y={296} width={18} height={4} />
    <rect x={100} y={296} width={18} height={4} />
    <circle cx={139} cy={290} r={1.6} className="head" />
  </g>
);
function Train() {
  return (
    <>
      <g className="tr-body">
        {[0, 131, 262].map(CAR)}
        {NOSE}
      </g>
      <rect className="tr-spill" x={0} y={300} width={537} height={44} />
      <ellipse className="tr-shadow" cx={268} cy={352} rx={300} ry={9} />
    </>
  );
}

function City() {
  return (
    <svg viewBox="0 0 1440 480" preserveAspectRatio="xMidYMax slice">
      <defs>
        <radialGradient id="amber" cx=".5" cy=".5" r=".5">
          <stop offset="0" className="amber-stop" stopOpacity=".14" />
          <stop offset="1" className="amber-stop" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="fog-stop" stopOpacity="0" />
          <stop offset=".7" className="fog-stop" stopOpacity=".5" />
          <stop offset="1" className="fog-stop" />
        </linearGradient>
        <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="haze-stop" stopOpacity="0" />
          <stop offset=".72" className="haze-stop" stopOpacity=".11" />
          <stop offset="1" className="haze-stop" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="trail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" className="trail-stop" stopOpacity="0" />
          <stop offset="1" className="trail-stop" stopOpacity=".55" />
        </linearGradient>
        <linearGradient id="spill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="spill-stop" stopOpacity=".10" />
          <stop offset="1" className="spill-stop" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="trShadow" cx=".5" cy=".5" r=".5">
          <stop offset="0" className="shadow-stop" stopOpacity=".7" />
          <stop offset="1" className="shadow-stop" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* cable-stayed bridge over the river, behind the far skyline */}
      <g className="bridge">
        {D.bridge.pylon.map((d, k) => (
          <path key={k} d={d} className="pylon" style={iv(k, 3)} />
        ))}
        <path d={D.bridge.cables} className="cables" />
        <rect className="deck" x={D.bridge.deck.x} y={D.bridge.deck.y} width={D.bridge.deck.w} height={D.bridge.deck.h} />
        <g className="deck-lights">
          {D.bridge.lights.map((x) => (
            <circle key={x} cx={x} cy={D.bridge.deck.y - 1} r={1.1} />
          ))}
        </g>
        <circle cx={D.bridge.air[0]} cy={D.bridge.air[1]} r={1.8} className="air" style={{ animationDelay: ".4s" }} />
      </g>

      {/* far layer (hazy), Baiyoke-style spire */}
      <g className="bkk-far">
        <g className="bld">
          {D.farTowers.map(([x, y, w, h], k) => (
            <rect key={k} x={x} y={y} width={w} height={h} style={iv(k, 34)} />
          ))}
          {D.farPaths.map((d, k) => (
            <path key={d} d={d} style={iv(31 + k, 34)} />
          ))}
        </g>
        <Windows list={D.farWins} />
      </g>
      <rect x={0} y={150} width={1440} height={170} fill="url(#haze)" />
      <ellipse cx={300} cy={285} rx={360} ry={60} fill="url(#amber)" />
      <ellipse cx={1150} cy={275} rx={340} ry={70} fill="url(#amber)" />

      {/* mid layer: State Tower dome, MahaNakhon pixel cut */}
      <g className="bkk-mid">
        <g className="bld">
          {D.midTowers.map(([x, y, w, h], k) => (
            <rect key={k} x={x} y={y} width={w} height={h} style={iv(k, 28)} />
          ))}
          {D.midPaths.map((p, k) => (
            <path key={p.d} d={p.d} className={p.dome ? "dome" : undefined} style={iv(23 + k, 28)} />
          ))}
        </g>
        <g className="crane">
          <path d="M566 300V150M574 300V150M566 150H574" />
          <path d="M566 300L574 286M574 286L566 272M566 272L574 258M574 258L566 244M566 244L574 230M574 230L566 216M566 216L574 202M574 202L566 188M566 188L574 174M574 174L566 160" />
          <path d="M520 150H690M520 150L570 136L690 150M570 136V150" />
          <path d="M670 150V205" />
          <rect x={664} y={205} width={12} height={7} />
          <rect x={522} y={150} width={16} height={10} />
        </g>
        <circle cx={570} cy={133} r={1.8} className="air" style={{ animationDelay: ".7s" }} />
        {D.antennas.map((d) => (
          <path key={d} d={d} className="ant" />
        ))}
        <g className="mn-cut">
          {D.mnCut.map((r) => (
            <rect key={r.y} x={r.x} y={r.y} width={12} height={9} />
          ))}
        </g>
        <Windows list={D.midWins} />
        {D.airLights.map(([cx, cy, d]) => (
          <circle key={cx} cx={cx} cy={cy} r={1.8} className="air" style={{ animationDelay: `${d}s` }} />
        ))}
      </g>

      {/* far guideway + train going left */}
      <g className="bts-far">
        <rect x={0} y={238} width={1440} height={8} className="beam" />
        <path d="M0 238.5H1440" className="beam-edge" />
        <g className="pillar">
          {D.farPillars.map((x, k) => (
            <rect key={x} x={x} y={246} width={6} height={60} style={pv(k)} />
          ))}
        </g>
        <g transform="translate(0 54.5) scale(.62)">
          <g className="bts-train far">
            <g transform="scale(-1 1)">
              <Train />
            </g>
          </g>
        </g>
      </g>

      {/* near guideway + train going right, street below */}
      <g className="bts-near">
        <g className="bts-train near">
          <Train />
        </g>
        <rect x={0} y={296} width={1440} height={12} className="beam" />
        <path d="M0 296.5H1440" className="beam-edge" />
        <rect x={0} y={398} width={1440} height={82} className="road" />
        <g className="pools">
          {[135, 435, 735, 1035, 1335].map((cx) => (
            <ellipse key={cx} cx={cx} cy={438} rx={70} ry={10} />
          ))}
        </g>
        <path d="M0 398.5H1440" className="curb" />
        <path d="M0 436H1440" className="lane" />
        <g transform="translate(0 428) scale(1.15)" className="lane-w">
          <g transform="scale(-1 1)">
            <Vehicle kind="car" dir="w" dur={16} del={-2} />
            <Vehicle kind="car" dir="w" dur={14} del={-8} />
            <Vehicle kind="taxi" dir="w" dur={18} del={-13} />
            <Vehicle kind="tuk" dir="w" dur={20} del={-6} />
            <Vehicle kind="moto" dir="w" dur={10} del={-3} />
            <Vehicle kind="moto2" dir="w" dur={11.5} del={-8.5} />
          </g>
        </g>
        <g className="pillar">
          {D.nearPillars.map((x, k) => (
            <path key={x} d={`M${x} 308H${x + 28}L${x + 20} 316V428H${x + 8}V316Z`} style={pv(k)} />
          ))}
        </g>
        <g transform="translate(0 464) scale(1.4)" className="lane-e">
          <Vehicle kind="car" dir="e" dur={13} del={-1} />
          <Vehicle kind="taxi" dir="e" dur={15} del={-6} />
          <Vehicle kind="bus" dir="e" dur={22} del={-12} />
          <Vehicle kind="car" dir="e" dur={12} del={-9} />
          <Vehicle kind="tuk" dir="e" dur={17} del={-3} />
          <Vehicle kind="moto" dir="e" dur={9} del={-2} />
          <Vehicle kind="moto2" dir="e" dur={10.5} del={-6} />
          <Vehicle kind="moto" dir="e" dur={8.5} del={-7.5} />
        </g>
      </g>
      <rect x={0} y={468} width={1440} height={12} fill="url(#fog)" />
    </svg>
  );
}

export default function ScrollStory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const scene = root.current;
      if (!scene || !motionOK()) return;
      const city = scene.querySelector(".scene-city");
      const about = document.getElementById("about");
      const sync = () => {
        if (!about) return;
        const aw = about.getBoundingClientRect().top;
        const f = Math.min(1, Math.max(0, (aw - FADE_AT) / (0.8 * window.innerHeight)));
        gsap.set(city, { opacity: 0.72 * f, yPercent: (1 - f) * -3, scale: 1.03 - 0.03 * f });
        if (f <= SHOW_IN) about.classList.add("show");
        else if (f >= SHOW_OUT) about.classList.remove("show");
      };
      const stage = (n: number) => {
        for (let k = 1; k <= 4; k++) scene.classList.toggle(`s${k}`, k <= n);
      };

      let n = 0;
      const current = () => n;

      // stage 1: the city starts building as the scene comes up the screen
      ScrollTrigger.create({
        trigger: scene,
        start: "top 35%",
        onEnter: () => stage(Math.max(1, current())),
        onLeaveBack: () => stage(0),
      });
      // stages 2–4 while the sticky pin holds (CSS: .scene is SCENE_VH tall, .scene-pin sticks)
      ScrollTrigger.create({
        trigger: scene,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const p = self.progress;
          n = p > S4 ? 4 : p > S3 ? 3 : p > S2 ? 2 : 1;
          stage(n);
          sync();
        },
        onRefresh: sync,
      });
      return () => about?.classList.remove("show");
    },
    { scope: root },
  );

  return (
    <section
      className="scene"
      id="scene"
      aria-label="Bangkok at night, built layer by layer"
      ref={root}
      style={{ "--scene-vh": SCENE_VH, "--scene-vh-phone": SCENE_VH_PHONE } as CSSProperties}
    >
      <div className="scene-pin">
        <div className="scene-city" aria-hidden="true">
          <City />
        </div>
      </div>
    </section>
  );
}
