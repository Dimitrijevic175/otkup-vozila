import { useTranslation } from 'react-i18next'

import logo from '@/assets/brand/logo-za-tamnu-podlogu.svg'
import { routes } from '@/config/routes'
import { site } from '@/config/site'
import { useCurrentYear } from '@/hooks/Footer/useCurrentYear'

const link =
  'flex min-h-11 min-w-11 items-center transition-colors duration-150 hover:text-foreground active:text-primary w-fit rounded-md'

export function Footer() {
  const { t } = useTranslation()
  const year = useCurrentYear()

  return (
    <footer className="border-t">
      <div className="mx-auto flex w-[calc(100%-2.5rem)] max-w-[101.2rem] flex-col gap-6 pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-muted-foreground lg:w-[92%]">
        <div className="flex flex-col gap-x-10 gap-y-2 lg:flex-row lg:items-center">
          <img
            src={logo}
            alt=""
            width={2684}
            height={781}
            loading="lazy"
            className="mb-2 h-auto w-22 lg:mr-auto lg:mb-0"
          />
          <a href={site.directions} target="_blank" rel="noreferrer" className={link}>
            <address className="not-italic">{site.address}</address>
          </a>
          <a href={site.phone.href} className={link}>
            {site.phone.display}
          </a>
          <div className="flex flex-wrap gap-x-10">
            <a
              href={site.whatsapp(t('contact.message'))}
              target="_blank"
              rel="noreferrer"
              className={link}
            >
              {t('contact.whatsapp')}
            </a>
            <a href={site.viber} className={link}>
              {t('contact.viber')}
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-x-10 border-t pt-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <a href={routes.legal} className={`${link} sm:order-2`}>
            {t('footer.legal')}
          </a>
          <p>
            © {year} <span translate="no">{t('footer.rights')}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
