import type { ReactNode } from 'react'

import { TowHook } from '@/components/TowHook'
import type { TowFrame } from './towStory'

const spokes = [0, 72, 144, 216, 288]

interface WheelProps {
  x: number
  r: number
  part: 'carWheel' | 'truckWheel'
  frame: TowFrame
}

function Wheel({ x, r, part, frame }: WheelProps) {
  return (
    <g transform={`translate(${x} ${-r})`}>
      <circle r={r - 2} className="fill-background" />
      <g data-part={part} transform={frame[part]} strokeWidth="2.5">
        <circle r={r * 0.62} />
        {spokes.map((angle) => (
          <path key={angle} d={`M0 ${-r * 0.16}V${-r * 0.62}`} transform={`rotate(${angle})`} />
        ))}
      </g>
    </g>
  )
}

interface TowSceneProps {
  label: string
  frame: TowFrame
  /** Scenery behind the vehicles, in the same units. */
  children?: ReactNode
}

/**
 * A wrecked car and our yellow truck. `frame` is the picture drawn first; useTowStory moves the
 * `data-part` elements from there.
 */
export function TowScene({ label, frame, children }: TowSceneProps) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="-800 -262 1600 300"
      preserveAspectRatio="xMidYMax slice"
      className="block h-full w-full overflow-visible"
      fill="none"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g data-part="world" transform={frame.world}>
        {children}
        <path d="M-3000 2.5H5000" className="stroke-cable" />
        <path d="M-3000 24H5000" className="stroke-border" strokeDasharray="46 60" />

        <g data-part="truck" transform={frame.truck} className="stroke-machine-line">
          <path d="M84 -56H436M250 -56V-34H340V-56" />
          <Wheel x={136} r={26} part="truckWheel" frame={frame} />
          <Wheel x={200} r={26} part="truckWheel" frame={frame} />
          <path
            d="M432 -38V-184Q432 -202 450 -202H518Q538 -202 545 -183L571 -114Q580 -104 580 -90V-38H552A40 40 0 0 0 472 -38Z"
            className="fill-machine"
          />
          <path d="M474 -182H512Q524 -182 529 -170L548 -118H474Z" className="fill-background" />
          <path d="M462 -188V-60M474 -100H488M580 -84H566" strokeWidth="2.5" />
          <path d="M458 -209H486" strokeWidth="7" />
          <Wheel x={512} r={29} part="truckWheel" frame={frame} />
          <g data-part="bed" transform={frame.bed}>
            <path d="M0 -84H402V-72H26Z" className="fill-machine" />
            <path d="M402 -84V-134" />
          </g>
        </g>

        <path data-part="cable" d={frame.cable} className="stroke-cable-strand" strokeWidth="3.5" />

        <g data-part="car" transform={frame.car} className="stroke-foreground">
          <path
            d="M-60 -34L-66 -60Q-67 -76 -53 -81L-28 -86C2 -112 32 -124 68 -124C110 -124 136 -111 166 -86L184 -87L205 -104L221 -85L240 -81L251 -65L243 -54L257 -45L246 -32A36 36 0 0 0 174 -32L36 -32A36 36 0 0 0 -36 -32Z"
            className="fill-background"
          />
          <path d="M-4 -87C18 -105 42 -113 70 -113V-87ZM81 -113C108 -112 126 -103 147 -87H81Z" />
          <path d="M-50 -66H168M75.5 -80V-40M88 -76H100M174 -84L200 -72" strokeWidth="2.5" />
          <path d="M112 -106L118 -97L111 -91M118 -97L128 -94" strokeWidth="2" />
          <Wheel x={0} r={29} part="carWheel" frame={frame} />
          <Wheel x={210} r={29} part="carWheel" frame={frame} />
        </g>

        <g data-part="hook" transform={frame.hook}>
          <TowHook />
        </g>
      </g>
    </svg>
  )
}
