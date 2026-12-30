import { HOUSE_X, type TowFrame } from '@/components/TowScene/towStory'

const stays = [70, 130, 190, 250, 310]

/** Belgrade far behind the road: Avala Tower, the Genex towers and the bridge over Ada. */
export function City({ frame }: { frame: TowFrame }) {
  return (
    <g data-part="city" transform={frame.city} className="stroke-border" strokeWidth="3.5">
      <g transform="translate(-330 0)">
        <path d="M-34 0L-6 -92L6 -92L34 0M0 -92V0M-6 -92L-4 -196M6 -92L4 -196M0 -232V-286" />
        <path d="M-11 -196H11L15 -214L11 -232H-11L-15 -214Z" />
      </g>
      <g transform="translate(400 0)">
        <path d="M-52 0V-196H-16V0M16 0V-222H52V0M-16 -186H16M-16 -170H16M10 -222H58V-238H10ZM34 -238V-262" />
        <path d="M-34 -180V-16M34 -206V-16" strokeWidth="2" />
      </g>
      <g transform="translate(1010 0)">
        <path d="M-15 0L0 -280L15 0M-350 -44H350M-250 -44V0M250 -44V0" />
        {stays.map((x, index) => (
          <path key={x} d={`M${-x} -44L0 ${-120 - index * 34}L${x} -44`} strokeWidth="2" />
        ))}
      </g>
    </g>
  )
}

/** Where the car goes. The lights come on when the truck arrives (`data-phase` on the section). */
export function House() {
  const light =
    'fill-background transition-[fill] duration-300 group-data-[phase=home]:fill-primary motion-reduce:transition-none'

  return (
    <g transform={`translate(${HOUSE_X} 0)`} className="stroke-foreground">
      <path d="M196 -230V-286H224V-210" className="fill-background" />
      <path d="M0 0V-186H272V0" className="fill-background" />
      <path d="M-20 -180L136 -290L292 -180Z" className="fill-background" />
      <path d="M118 -204H154V-240H118Z" className={light} />
      <path d="M142 0V-112H188V0" />
      <path d="M212 -66H250V-112H212ZM231 -112V-66" className={light} />
      <path d="M178 -54V-48" />
    </g>
  )
}
