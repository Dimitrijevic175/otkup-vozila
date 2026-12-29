import { MapPinIcon, PhoneIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ViberIcon, WhatsAppIcon } from '@/components/BrandIcons'
import { sectionIds } from '@/config/routes'
import { site } from '@/config/site'

export function Contact() {
  const { t, i18n } = useTranslation()
  // Viber's own link scheme opens the app in place; a new tab would stay empty.
  const rows = [
    { key: 'phone', href: site.phone.href, value: site.phone.display, Icon: PhoneIcon },
    {
      key: 'whatsapp',
      href: site.whatsapp(t('contact.message')),
      value: t('contact.write'),
      Icon: WhatsAppIcon,
      newTab: true,
    },
    { key: 'viber', href: site.viber, value: t('contact.write'), Icon: ViberIcon },
    {
      key: 'address',
      href: site.directions,
      value: site.address,
      Icon: MapPinIcon,
      newTab: true,
    },
  ] as const

  return (
    <section
      id={sectionIds.contact}
      aria-labelledby="contact-title"
      className="mx-auto grid w-[calc(100%-2.5rem)] max-w-[101.2rem] grid-cols-1 gap-x-20 gap-y-10 py-20 lg:w-[92%] lg:grid-cols-[5fr_7fr] lg:py-32"
    >
      <div className="flex min-w-0 flex-col justify-between gap-8 lg:order-2">
        <div className="flex flex-col gap-4">
          <h2
            id="contact-title"
            className="text-[min(2.25rem,10vw)] leading-none sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {t('contact.title')}
          </h2>
          <p className="max-w-[32em] text-lg text-pretty text-muted-foreground lg:text-xl">
            {t('contact.subtitle')}
          </p>
        </div>

        <ul className="flex flex-col divide-y border-y">
          {rows.map(({ key, href, value, Icon, ...row }) => (
            <li key={key}>
              <a
                href={href}
                {...('newTab' in row && { target: '_blank', rel: 'noreferrer' })}
                className="group flex touch-manipulation items-center gap-[min(1.25rem,4vw)] rounded-md py-4 outline-none focus-visible:ring-3 focus-visible:ring-ring lg:gap-7 lg:py-6"
              >
                <Icon
                  aria-hidden="true"
                  className="size-[min(1.75rem,8vw)] shrink-0 text-highlight lg:size-8"
                />
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-muted-foreground lg:text-lg">{t(`contact.${key}`)}</span>
                  <span className="text-[min(1.375rem,6.5vw)] leading-tight font-medium transition-colors duration-150 group-hover:text-highlight group-active:text-highlight lg:text-3xl">
                    {value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* The key replaces the map on a language change; a new src alone would add a Back step. */}
      <iframe
        key={i18n.language}
        src={site.mapEmbed(i18n.language)}
        title={t('contact.map')}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[min(28rem,75svh)] w-full rounded-3xl border-0 bg-card lg:order-1 lg:h-[44rem]"
      />
    </section>
  )
}
