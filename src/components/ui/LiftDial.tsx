import type { Ref } from "react";
import { chapters } from "@/content/nav";

const CX = 140, CY = 136;
const at = (i: number, r: number) => {
  const a = ((180 - i * 36) * Math.PI) / 180;
  return { x: +(CX + r * Math.cos(a)).toFixed(2), y: +(CY - r * Math.sin(a)).toFixed(2) };
};

/** Needle angle for a floor: 0 = straight up; hero (-1) parks on I. */
export const needleAngle = (i: number) => Math.max(0, i) * 36 - 90;
export const NEEDLE_ORIGIN = `${CX} ${CY}`;

/** 1920s lift floor indicator: brass arc, I–VI, ember needle. Decorative — the floor links carry the meaning. */
export default function LiftDial({ index, needleRef }: { index: number; needleRef: Ref<SVGGElement> }) {
  return (
    <svg className="lift-dial" viewBox="0 0 280 150" width={280} aria-hidden="true">
      <path className="ld-outer" d="M18 136 A122 122 0 0 1 262 136" />
      <path className="ld-inner" d="M34 136 A106 106 0 0 1 246 136" />
      {chapters.map((c, i) => {
        const a = at(i, 106), b = at(i, 96), t = at(i, 80);
        return (
          <g key={c.id}>
            <line className="ld-tick" x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
            <text className={`ld-num${i === index ? " on" : ""}`} x={t.x} y={t.y + 6} textAnchor="middle">
              {c.n}
            </text>
          </g>
        );
      })}
      <g className="ld-needle" ref={needleRef}>
        <line x1={140} y1={146} x2={140} y2={46} />
        <path d="M140 40 L135 52 L145 52 Z" />
      </g>
      <circle className="ld-pivot" cx={CX} cy={CY} r={8} />
      <circle className="ld-dot" cx={CX} cy={CY} r={2.5} />
    </svg>
  );
}
