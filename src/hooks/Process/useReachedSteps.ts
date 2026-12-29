import { useEffect, useRef, useState } from 'react'

/**
 * How many `[data-step]` markers are above the line the hook hangs on: 25% from the bottom of the
 * screen. The same 25% is the hook's sticky offset in CableTrack.
 */
export function useReachedSteps<T extends Element>() {
  const ref = useRef<T>(null)
  const [reached, setReached] = useState(0)

  useEffect(() => {
    const markers = [...(ref.current?.querySelectorAll('[data-step]') ?? [])]
    const above = new Set<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) above.add(target)
          else above.delete(target)
        }
        setReached(above.size)
      },
      // The huge top margin keeps markers that scrolled off the top counted as reached.
      { rootMargin: '100000px 0px -25% 0px', threshold: 0.5 },
    )
    markers.forEach((marker) => observer.observe(marker))
    return () => observer.disconnect()
  }, [])

  return { ref, reached }
}
