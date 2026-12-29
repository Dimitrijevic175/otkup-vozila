import { useSeen } from '@/hooks/shared/useSeen'
import { cn } from '@/lib/utils'

/** Bottom to top. The top note stays put while the others fan out from under it. */
const notes = ['[--fan:-24deg]', '[--fan:-12deg]', '[--fan:0deg]']

/** Three banknotes in the hero's line style. They fan open once, when they come on screen. */
export function Banknotes() {
  const { ref, seen } = useSeen<SVGSVGElement>()

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 400 230"
      fill="none"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full max-w-[26rem] stroke-primary-foreground"
    >
      {notes.map((fan) => (
        <g
          key={fan}
          className={cn(
            'origin-[70px_200px] transition-[rotate] duration-700 ease-out-ui motion-reduce:transition-none',
            fan,
            seen ? 'rotate-(--fan)' : 'motion-reduce:rotate-(--fan)',
          )}
        >
          <rect x="60" y="86" width="250" height="124" rx="12" className="fill-primary" />
          <rect x="76" y="102" width="218" height="92" rx="5" strokeWidth="2.5" />
          <circle cx="185" cy="148" r="31" />
          <path d="M197 135A17 17 0 1 0 197 161M163 143H187M163 153H187" />
          <path d="M96 122H118M252 174H274" strokeWidth="2.5" />
        </g>
      ))}
    </svg>
  )
}
