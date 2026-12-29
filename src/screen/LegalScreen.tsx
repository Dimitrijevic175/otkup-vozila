import { useTranslation } from 'react-i18next'

import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { Legal } from '@/sections/Legal/Legal'
import { PageLayout } from './PageLayout'

export function LegalScreen() {
  const { t } = useTranslation()
  useDocumentMeta(`${t('legal.title')} | ${t('meta.title')}`, t('legal.description'))

  return (
    <PageLayout>
      <Legal />
    </PageLayout>
  )
}
