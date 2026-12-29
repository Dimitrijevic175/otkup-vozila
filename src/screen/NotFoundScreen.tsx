import { useTranslation } from 'react-i18next'

import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { NotFound } from '@/sections/NotFound/NotFound'
import { PageLayout } from './PageLayout'

export function NotFoundScreen() {
  const { t } = useTranslation()
  useDocumentMeta(`${t('notFound.title')} | ${t('meta.title')}`, t('notFound.text'))

  return (
    <PageLayout>
      <NotFound />
    </PageLayout>
  )
}
