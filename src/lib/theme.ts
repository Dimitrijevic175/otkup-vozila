/**
 * Light or dark, kept as the `dark` class on <html>. index.html sets it before the first paint;
 * this file handles what happens later.
 */
const system = () => matchMedia('(prefers-color-scheme: dark)')

const canvas = { light: '#ffffff', dark: '#000000' }

function apply(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark)
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', dark ? canvas.dark : canvas.light)
}

/** Follows the device while the page is open, until the visitor picks a theme. */
export function followSystemTheme() {
  system().addEventListener('change', ({ matches }) => {
    try {
      if (localStorage.getItem('theme')) return
    } catch {
      // Storage is blocked, so no choice was saved.
    }
    apply(matches)
  })
}

/** Switches the theme; the new one spreads from the given element. */
export function switchTheme(from: Element) {
  const root = document.documentElement
  const dark = !root.classList.contains('dark')
  try {
    // Back to what the device uses: nothing to remember, the site follows the device again.
    if (dark === system().matches) localStorage.removeItem('theme')
    else localStorage.setItem('theme', dark ? 'dark' : 'light')
  } catch {
    // Storage is blocked: the choice lasts until the page closes.
  }

  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply(dark)
    return
  }
  const { left, top, width, height } = from.getBoundingClientRect()
  root.style.setProperty('--theme-x', `${left + width / 2}px`)
  root.style.setProperty('--theme-y', `${top + height / 2}px`)
  document.startViewTransition(() => apply(dark))
}
