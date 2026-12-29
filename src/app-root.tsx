import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import { routes } from '@/config/routes'
import i18n from '@/i18n'
import { followSystemTheme } from '@/lib/theme'
import App from './App'

followSystemTheme()

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// The build puts Serbian text into every page (scripts/prerender.mjs). Anyone else gets a fresh render.
const path = location.pathname.replace(/\/+$/, '') || routes.home
const page = Object.values<string>(routes).includes(path) ? path : '404'
const prerendered = root.dataset.page === page && i18n.resolvedLanguage === 'sr'

if (prerendered) hydrateRoot(root, app)
else flushSync(() => createRoot(root).render(app))

// From here on the page is the app's: index.css no longer hides it when the language changes.
delete root.dataset.page
