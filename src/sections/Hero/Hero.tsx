import { PhoneIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ButtonLink } from '@/components/ButtonLink'
import { sectionIds } from '@/config/routes'
import { site } from '@/config/site'
import { FloatingBrands } from './FloatingBrands'
import { PhonePlate } from './PhonePlate'

const kinds = ['cars', 'vans', 'damaged', 'broken'] as const

/**
 * Fills exactly one screen, on phones too: sizes follow the screen's width and height (`--svh`).
 * `data-nosnippet` keeps Google from describing the site with this text, plate included, so it uses the
 * meta description. The spaces between the title's lines separate the words when the text is read out.
 */
export function Hero() {
  const { t } = useTranslation()
  const button =
    'rounded-lg px-3 text-[0.9375rem] max-[22rem]:text-sm max-sm:h-[clamp(2.75rem,calc(var(--svh)*8),3.25rem)] sm:px-7 sm:text-base'

  return (
    <section className="flex min-h-[calc(var(--svh)*100)] flex-col overflow-clip bg-background">
      <div className="relative flex flex-1 flex-col pt-[calc(max(0.75rem,env(safe-area-inset-top))+4.75rem)]">
        <div
          data-nosnippet
          className="relative z-1 mx-auto flex w-[calc(100%-2.5rem)] max-w-[101.2rem] flex-col gap-[min(1.25rem,calc(var(--svh)*2.2))] lg:my-auto lg:w-[92%] lg:gap-[min(2rem,calc(var(--svh)*3.5))] lg:pb-[calc(var(--svh)*4)]"
        >
          <h1 className="flex enter flex-col gap-[0.12em] font-condensed text-[min(17.5vw,calc(var(--svh)*11),8rem)] leading-[0.95] font-bold tracking-[-0.01em] not-italic [--enter-distance:18px] [--enter-duration:700ms] [--enter-opacity:1] lg:text-[min(8.4vw,calc(var(--svh)*18),9.5rem)]">
            <span>{t('hero.title')}</span>{' '}
            <span className="flex flex-col gap-[0.12em] lg:flex-row lg:items-center lg:gap-[0.22em]">
              <span>{t('hero.callTitle')}</span>{' '}
              <PhonePlate className="text-[min(15.4vw,calc(var(--svh)*11),8rem)] tracking-[0.01em] lg:text-[0.86em]" />
            </span>
          </h1>
          <p className="max-w-[27em] enter text-[clamp(0.875rem,calc(var(--svh)*2.5),1rem)] text-pretty [--enter-delay:110ms] sm:text-lg lg:text-xl">
            {t('hero.subtitle')}
          </p>
          <div className="grid w-full max-w-sm enter grid-cols-2 gap-3 [--enter-delay:170ms] [--enter-distance:8px] lg:max-w-md">
            <ButtonLink href={site.phone.href} size="xl" className={button}>
              <PhoneIcon
                data-icon="inline-start"
                aria-hidden="true"
                className="max-[22rem]:hidden"
              />
              {t('hero.call')}
            </ButtonLink>
            <ButtonLink
              href={`#${sectionIds.contact}`}
              size="xl"
              variant="outline"
              className={`border-foreground/60 bg-transparent dark:border-foreground/60 dark:bg-transparent ${button}`}
            >
              {t('hero.offer')}
            </ButtonLink>
          </div>
        </div>
        <FloatingBrands className="relative mx-5 my-[min(0.5rem,calc(var(--svh)*0.9))] min-h-[clamp(3.5rem,calc(var(--svh)*11),5rem)] flex-1 enter [--enter-delay:230ms] [--enter-distance:0px] lg:absolute lg:inset-0 lg:top-20 lg:m-0" />
      </div>

      <div className="bg-card pb-[env(safe-area-inset-bottom)]">
        <ul
          role="list"
          className="mx-auto grid w-[calc(100%-2.5rem)] max-w-[101.2rem] grid-cols-2 gap-x-4 gap-y-1 py-[clamp(0.5rem,calc(var(--svh)*1.7),0.75rem)] text-sm font-medium max-[22rem]:text-xs sm:grid-cols-4 lg:w-[92%] lg:py-6 lg:text-lg"
        >
          {kinds.map((kind) => (
            <li key={kind} className="flex items-center gap-2.5 lg:gap-4">
              <span aria-hidden="true" className="h-0.5 w-5 shrink-0 bg-primary lg:w-12" />
              {t(`hero.kinds.${kind}`)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
