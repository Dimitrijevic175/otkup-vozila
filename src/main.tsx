import './index.css'

const start = () => void import('./app-root')

// The page is already readable HTML, so the app loads after the first paint and never delays it.
// No first paint to wait for in development (the HTML is empty) or for English (it is hidden).
if (
  document.getElementById('root')?.hasChildNodes() &&
  document.documentElement.lang !== 'en' &&
  globalThis.PerformanceObserver?.supportedEntryTypes?.includes('paint')
) {
  new PerformanceObserver((_, observer) => {
    observer.disconnect()
    start()
  }).observe({ type: 'paint', buffered: true })
} else start()
