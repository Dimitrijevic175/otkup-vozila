import { useLayoutEffect, useRef } from 'react'

import { towStory } from '@/components/TowScene/towStory'

/**
 * Plays the towing story with the scroll position: how far the pinned child has moved inside the
 * section. It writes straight to the SVG, so React never renders while scrolling. Elements pick
 * their transform with `data-part`.
 */
export function useTowStory() {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const track = ref.current
    const stage = track?.firstElementChild
    if (!track || !stage) return
    const parts = [...track.querySelectorAll<SVGElement>('[data-part]')]
    let last = -1

    const draw = () => {
      const outer = track.getBoundingClientRect()
      const inner = stage.getBoundingClientRect()
      const distance = outer.height - inner.height
      // Nothing to scroll through (reduced motion): the last picture.
      const progress =
        distance < 1 ? 1 : Math.min(1, Math.max(0, (inner.top - outer.top) / distance))
      if (progress === last) return
      last = progress
      const frame = towStory(progress)
      for (const part of parts) {
        const name = part.dataset.part as keyof typeof frame
        part.setAttribute(name === 'cable' ? 'd' : 'transform', frame[name])
      }
      track.dataset.phase = frame.phase
    }

    // Also runs once at the start, before the first paint.
    const sizes = new ResizeObserver(draw)
    sizes.observe(track)
    // Scrolling the rest of the page costs nothing.
    const view = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener('scroll', draw, { passive: true })
      else window.removeEventListener('scroll', draw)
      draw()
    })
    view.observe(track)
    return () => {
      sizes.disconnect()
      view.disconnect()
      window.removeEventListener('scroll', draw)
    }
  }, [])

  return ref
}
