import { MoonIcon, SunIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { switchTheme } from '@/lib/theme'

/** CSS picks the icon, not React: the ready HTML doesn't know the visitor's theme. */
export function ThemeSwitch() {
  const { t } = useTranslation()

  return (
    <Button
      variant="ghost"
      size="icon-touch"
      aria-label={t('nav.switchTheme')}
      onClick={(event) => switchTheme(event.currentTarget)}
    >
      <SunIcon aria-hidden="true" className="hidden dark:block" />
      <MoonIcon aria-hidden="true" className="dark:hidden" />
    </Button>
  )
}
