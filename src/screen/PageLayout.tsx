import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { Footer } from '@/sections/Footer/Footer'
import { Navbar } from '@/sections/Navbar/Navbar'

/** Frame shared by every page: skip link, navigation, content, footer. */
export function PageLayout({ children }: { children: ReactNode }) {
  const { t } = useTranslation()

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-primary px-5 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t('nav.skip')}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </>
  )
}
