import { useEffect, useRef, useState } from 'react'

/** Turns true once, when most of the element has been on screen. For one-shot reveals. */
export function useSeen<T extends Element>(threshold = 0.6) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        observer.disconnect()
      },
      { threshold },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, seen }
}
