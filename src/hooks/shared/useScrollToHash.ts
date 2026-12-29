import { useEffect } from 'react'

/**
 * The browser looks for #section before React has rendered it, so a shared link needs a second look.
 * On reload and Back the browser returns to where the visitor was; that position wins.
 * Smooth scrolling (index.css) starts only after loading: it would still be running when this jumps.
 */
export function useScrollToHash() {
  useEffect(() => {
    const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    const id = window.location.hash.slice(1)
    if (id && (!navigation || navigation.type === 'navigate'))
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })

    const allowSmooth = () => {
      document.documentElement.dataset.smooth = ''
    }
    if (document.readyState === 'complete') allowSmooth()
    else window.addEventListener('load', allowSmooth, { once: true })
    return () => window.removeEventListener('load', allowSmooth)
  }, [])
}
