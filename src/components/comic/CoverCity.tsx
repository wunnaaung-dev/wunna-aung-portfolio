import * as D from "@/components/sections/scene-data";

/**
 * Bangkok skyline + elevated BTS behind the cover portrait, flat-inked from the
 * scroll-story geometry (scene-data.ts). Decorative.
 */
export function CoverCity() {
  return (
    <svg className="cc-city" viewBox="0 0 1440 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <g className="cc-far">
        {D.farTowers.map(([x, y, w, h], k) => (
          <rect key={k} x={x} y={y} width={w} height={h} />
        ))}
        {D.farPaths.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g className="cc-mid">
        {D.midTowers.map(([x, y, w, h], k) => (
          <rect key={k} x={x} y={y} width={w} height={h} />
        ))}
        {D.midPaths.map((p) => (
          <path key={p.d} d={p.d} />
        ))}
      </g>
      <g className="cc-wins">
        {D.midWins.filter((w) => !w.cool).map((w, k) => (
          <rect key={k} x={w.x} y={w.y} width={2.4} height={3.4} />
        ))}
      </g>
      <BtsTrack y={296} train={false} />
      <rect className="cc-road" x={0} y={398} width={1440} height={82} />
    </svg>
  );
}

/** Elevated guideway with pillars and a lit three-car train, in ink. */
export function BtsTrack({ y, train = true, x0 = 0 }: { y: number; train?: boolean; x0?: number }) {
  return (
    <g className="cc-bts">
      {train && (
        <g className="cc-train" transform={`translate(${x0 + 330} ${y - 40})`}>
          {[0, 136, 272].map((cx) => (
            <g key={cx} transform={`translate(${cx} 0)`}>
              <rect className="car" x={0} y={0} width={130} height={36} rx={3} />
              {[12, 36, 60, 84, 108].map((wx) => (
                <rect key={wx} className="win" x={wx} y={9} width={14} height={11} />
              ))}
            </g>
          ))}
          <path className="car" d="M408 0H420Q438 4 442 36H408Z" />
          <circle className="head" cx={436} cy={28} r={2.2} />
        </g>
      )}
      <rect className="beam" x={0} y={y} width={1440} height={12} />
      <path className="edge" d={`M0 ${y + 0.5}H1440`} />
      {D.nearPillars.map((x) => (
        <path key={x} className="pillar" d={`M${x} ${y + 12}H${x + 28}L${x + 20} ${y + 20}V${y + 102}H${x + 8}V${y + 20}Z`} />
      ))}
    </g>
  );
}

/**
 * Ink treatment for the cover photo: desaturate → contrast → halftone dot mask,
 * plus an ember rim along the lit edge. Colours come from tokens (flood-color via CSS vars).
 */
export function InkFilter() {
  const dot =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='6' height='6'%3E%3CradialGradient id='d'%3E%3Cstop offset='0' stop-color='white'/%3E%3Cstop offset='1' stop-color='black'/%3E%3C/radialGradient%3E%3Crect width='6' height='6' fill='url(%23d)'/%3E%3C/svg%3E";
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <filter id="ink" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
        {/* 1 · desaturate */}
        <feColorMatrix type="saturate" values="0" result="grey" />
        {/* 2 · contrast */}
        <feComponentTransfer in="grey" result="hard">
          <feFuncR type="linear" slope="1.45" intercept="-0.08" />
          <feFuncG type="linear" slope="1.45" intercept="-0.08" />
          <feFuncB type="linear" slope="1.45" intercept="-0.08" />
        </feComponentTransfer>
        {/* 3 · halftone: tone + dot field, thresholded, mixed back over the contrast pass */}
        <feImage href={dot} x="0" y="0" width="6" height="6" result="dot" />
        <feTile in="dot" result="dots" />
        <feComposite in="hard" in2="dots" operator="arithmetic" k1="0" k2="1" k3="1" k4="-0.85" result="sum" />
        <feComponentTransfer in="sum" result="tone">
          <feFuncR type="discrete" tableValues="0 1" />
          <feFuncG type="discrete" tableValues="0 1" />
          <feFuncB type="discrete" tableValues="0 1" />
          <feFuncA type="linear" slope="0" intercept="1" />
        </feComponentTransfer>
        <feComposite in="hard" in2="tone" operator="arithmetic" k1="0" k2="0.72" k3="0.28" k4="0" result="inked" />
        {/* 4 · ember rim: the edge of the lit area, tinted ember, screened on */}
        <feColorMatrix in="grey" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  4 0 0 0 -1.3" result="lit" />
        <feMorphology in="lit" operator="erode" radius="3" result="litCore" />
        <feComposite in="lit" in2="litCore" operator="out" result="rimMask" />
        <feGaussianBlur in="rimMask" stdDeviation="1.6" result="rimSoft" />
        <feFlood className="ink-ember" floodOpacity="0.9" result="ember" />
        <feComposite in="ember" in2="rimSoft" operator="in" result="rim" />
        <feBlend in="rim" in2="inked" mode="screen" />
      </filter>
    </svg>
  );
}
