import { PhoneIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ButtonLink } from '@/components/ButtonLink'
import { Logo } from '@/components/Logo'
import { routes } from '@/config/routes'
import { site } from '@/config/site'
import { LanguageSwitch } from './LanguageSwitch'
import { MobileMenu } from './MobileMenu'
import { navItems } from './navItems'
import { ThemeSwitch } from './ThemeSwitch'

export function Navbar() {
  const { t } = useTranslation()

  // The links need 1280px in Serbian; narrower screens get the menu button.
  // With very large text the phone button gives way to the logo; the hero has the same button.
  return (
    <header className="@container fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-40 pr-[max(0.75rem,env(safe-area-inset-right))] pl-[max(0.75rem,env(safe-area-inset-left))] lg:px-0">
      <div className="mx-auto flex h-15 items-center gap-2 rounded-full border bg-background pr-2 pl-5 max-[22rem]:gap-0 max-[22rem]:pl-4 lg:w-[92%] lg:max-w-[101.2rem]">
        <a
          href={routes.home}
          aria-label={t('nav.home')}
          className="mr-auto flex h-11 min-w-0 items-center rounded-md"
        >
          <Logo className="h-10 min-w-0 max-[22rem]:h-8" />
        </a>
        <nav aria-label={t('nav.label')} className="mr-auto hidden xl:flex">
          {navItems.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              className="flex h-11 items-center rounded-full px-2.25 text-[0.9375rem] whitespace-nowrap text-muted-foreground transition-colors duration-150 hover:text-foreground min-[90rem]:px-4"
            >
              {t(key)}
            </a>
          ))}
        </nav>
        <ThemeSwitch />
        <LanguageSwitch />
        <MobileMenu />
        <ButtonLink
          href={site.phone.href}
          aria-label={t('nav.call', { phone: site.phone.display })}
          size="touch"
          className="max-sm:size-11 max-sm:px-0 @max-[14rem]:hidden"
        >
          <PhoneIcon data-icon="inline-start" aria-hidden="true" />
          <span className="max-sm:hidden">{site.phone.display}</span>
        </ButtonLink>
      </div>
    </header>
  )
}
