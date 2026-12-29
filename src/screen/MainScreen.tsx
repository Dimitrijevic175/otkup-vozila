import { Suspense } from 'react'

import { useScrollToHash } from '@/hooks/shared/useScrollToHash'
import { useTranslation } from 'react-i18next'

import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { About } from '@/sections/About/About'
import { Benefits } from '@/sections/Benefits/Benefits'
import { Contact } from '@/sections/Contact/Contact'
import { Faq } from '@/sections/Faq/Faq'
import { Hero } from '@/sections/Hero/Hero'
import { Process } from '@/sections/Process/Process'
import { Reviews } from '@/sections/Reviews/Reviews'
import { Vehicles } from '@/sections/Vehicles/Vehicles'
import { PageLayout } from './PageLayout'

/**
 * Composes all sections into the full website. Nothing here loads lazily: the Suspense boundaries let
 * React bring the ready HTML to life section by section, so a slow phone never freezes for all of it.
 */
export function MainScreen() {
  useScrollToHash()
  const { t } = useTranslation()
  useDocumentMeta(t('meta.title'), t('meta.description'))

  return (
    <PageLayout>
      <Hero />
      <Suspense>
        <Vehicles />
      </Suspense>
      <Suspense>
        <Process />
      </Suspense>
      <Suspense>
        <Benefits />
      </Suspense>
      <Suspense>
        <About />
      </Suspense>
      <Suspense>
        <Faq />
      </Suspense>
      <Suspense>
        <Reviews />
      </Suspense>
      <Suspense>
        <Contact />
      </Suspense>
    </PageLayout>
  )
}
