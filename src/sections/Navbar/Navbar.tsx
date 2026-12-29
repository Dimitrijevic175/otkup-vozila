import { PhoneIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import logo from '@/assets/brand/logo-za-tamnu-podlogu.svg'
import { ButtonLink } from '@/components/ButtonLink'
import { routes } from '@/config/routes'
import { site } from '@/config/site'
import { LanguageSwitch } from './LanguageSwitch'
import { MobileMenu } from './MobileMenu'
import { navItems } from './navItems'

export function Navbar() {
  const { t } = useTranslation()

  // With very large text the phone button gives way to the logo; the hero has the same button.
  return (
    <header className="@container fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-40 pr-[max(0.75rem,env(safe-area-inset-right))] pl-[max(0.75rem,env(safe-area-inset-left))] lg:px-0">
      <div className="mx-auto flex h-15 items-center gap-2 rounded-full border bg-background pr-2 pl-5 max-[22rem]:gap-0 max-[22rem]:pl-4 lg:w-[92%] lg:max-w-[101.2rem]">
        <a href={routes.home} className="mr-auto flex h-11 min-w-0 items-center rounded-md">
          <img
            src={logo}
            alt={t('nav.home')}
            width={2684}
            height={781}
            className="h-9 w-auto min-w-0 object-contain object-left max-[22rem]:h-8"
          />
        </a>
        <nav aria-label={t('nav.label')} className="mr-auto hidden lg:flex">
          {navItems.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              className="flex h-11 items-center rounded-full px-1.5 text-sm whitespace-nowrap text-muted-foreground transition-colors duration-150 hover:text-foreground xl:px-4 xl:text-[0.9375rem]"
            >
              {t(key)}
            </a>
          ))}
        </nav>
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
