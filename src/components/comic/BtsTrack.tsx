import * as D from "@/components/sections/scene-data";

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
