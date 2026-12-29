import { useLayoutEffect, useRef } from 'react'

import { LOADED, towStory } from '@/sections/Hero/towStory'

/**
 * Plays the hero story with the scroll position. It writes straight to the SVG, so React never
 * renders while scrolling. Elements pick their transform with `data-part`.
 */
export function useTowStory() {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const track = ref.current
    if (!track) return
    const parts = [...track.querySelectorAll<SVGElement>('[data-part]')]
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let last = -1

    const draw = () => {
      // The pinned child, not the window: the window grows when a phone hides its address bar.
      const distance = track.offsetHeight - (track.firstElementChild as HTMLElement).offsetHeight
      // Reduced motion and screens too short to pin get one still frame.
      const progress =
        reduced.matches || distance < 100
          ? LOADED
          : Math.min(1, Math.max(0, window.scrollY / distance))
      if (progress === last) return
      last = progress
      const frame = towStory(progress)
      for (const part of parts) {
        const name = part.dataset.part as keyof typeof frame
        part.setAttribute(name === 'cable' ? 'd' : 'transform', frame[name])
      }
      track.dataset.phase = frame.phase
    }

    draw()
    window.addEventListener('scroll', draw, { passive: true })
    window.addEventListener('resize', draw)
    reduced.addEventListener('change', draw)
    return () => {
      window.removeEventListener('scroll', draw)
      window.removeEventListener('resize', draw)
      reduced.removeEventListener('change', draw)
    }
  }, [])

  return ref
}
