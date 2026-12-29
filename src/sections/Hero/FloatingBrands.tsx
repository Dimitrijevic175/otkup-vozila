import type { CSSProperties } from 'react'

import { cn } from '@/lib/utils'
import { carBrands } from './carBrands'

/**
 * Car makers' emblems hovering in the hero's free space, each turning around once in a while.
 * Phones: a band under the buttons. Wide screens: everything to the right of the text.
 * Decoration only, CSS only, still when reduced motion is on.
 */
export function FloatingBrands({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none', className)}>
      {/* Its own absolute box: Chrome reads the height of a stretched flex item as 0 for cqh. */}
      <div className="@container-size absolute inset-0 [--unit:min(15cqw,40cqh)] lg:[--unit:min(7.5cqw,17cqh)]">
        {carBrands.map(({ name, path, scale, phone, wide }, index) => {
          const style = {
            '--scale': scale,
            '--x': `${phone?.[0]}%`,
            '--y': `${phone?.[1]}%`,
            '--wide-x': `${wide[0]}%`,
            '--wide-y': `${wide[1]}%`,
            // Different lengths and negative delays: every emblem is somewhere else in its own cycle.
            '--hover-time': `${7 + (index % 4) * 1.3}s`,
            '--turn-time': `${15 + (index % 5) * 2}s`,
            '--offset': `${index * -3.7}s`,
          } as CSSProperties
          return (
            <span
              key={name}
              style={style}
              className={cn(
                'absolute top-(--y) left-(--x) size-[calc(var(--unit)*var(--scale))] -translate-1/2 lg:top-(--wide-y) lg:left-(--wide-x)',
                !phone && 'max-lg:hidden',
                scale < 1 && 'opacity-60',
              )}
            >
              <span className="block brand-hover">
                <span className="block brand-turn">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="block size-full">
                    <path d={path} />
                  </svg>
                </span>
              </span>
            </span>
          )
        })}
      </div>
    </div>
  )
}
