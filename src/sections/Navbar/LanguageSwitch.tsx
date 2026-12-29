import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { chooseLanguage } from '@/i18n'

export function LanguageSwitch() {
  const { t, i18n } = useTranslation()
  const next = i18n.resolvedLanguage === 'en' ? 'sr' : 'en'

  return (
    <Button
      variant="ghost"
      size="icon-touch"
      lang={next}
      aria-label={t('nav.switchLanguage')}
      onClick={() => chooseLanguage(next)}
    >
      {next.toUpperCase()}
    </Button>
  )
}
