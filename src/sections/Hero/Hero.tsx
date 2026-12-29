import { PhoneIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ButtonLink } from '@/components/ButtonLink'
import { sectionIds } from '@/config/routes'
import { site } from '@/config/site'
import { useTowStory } from '@/hooks/Hero/useTowStory'
import { TowScene } from './TowScene'
import { towStory } from './towStory'

const firstFrame = towStory(0)

/** The section is taller than the screen; its content stays pinned while scrolling plays the story. */
export function Hero() {
  const { t } = useTranslation()
  const ref = useTowStory()
  const button = 'px-3 text-[0.9375rem] max-[22rem]:text-sm sm:px-7 sm:text-base'

  return (
    <section
      ref={ref}
      data-phase={firstFrame.phase}
      className="group h-[240svh] motion-reduce:h-auto lg:h-[280svh] lg:motion-reduce:h-auto [@media(max-height:33rem)]:h-auto"
    >
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-24 lg:pt-32 [@media(max-height:33rem)]:static [@media(max-height:33rem)]:h-auto">
        <div className="flex flex-col items-center gap-4 px-5 text-center lg:gap-6">
          <h1 className="enter text-[min(16vw,5.75rem)] leading-[0.95] [--enter-distance:18px] [--enter-duration:700ms] [--enter-opacity:1] lg:text-[clamp(5rem,8.4vw,9.5rem)] [@media(max-height:33rem)]:text-[min(3rem,10vw)]">
            {t('hero.titleStart')}{' '}
            <span className="max-lg:block [@media(max-height:33rem)]:inline">
              {t('hero.titleAccent')}
            </span>
          </h1>
          <p className="enter text-lg text-muted-foreground [--enter-delay:110ms] lg:text-2xl">
            {t('hero.subtitle')}
          </p>
          <p className="flex enter flex-wrap items-center justify-center gap-x-2.5 rounded-full border px-4 py-1.5 text-sm [--enter-delay:170ms] [--enter-distance:0px] max-[22rem]:px-3 max-[22rem]:text-xs lg:text-base">
            <strong className="font-semibold text-primary">{t('hero.badgePrice')}</strong>
            <span>{t('hero.badgeText')}</span>
          </p>
          <div className="grid w-full max-w-sm enter grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-3 [--enter-delay:230ms] [--enter-distance:8px]">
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
              variant="secondary"
              className={button}
            >
              {t('hero.offer')}
            </ButtonLink>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 flex-col justify-end pb-[max(1rem,env(safe-area-inset-bottom))] lg:pb-6">
          <div className="relative h-[min(49vw,24rem)] max-h-[calc(100%-2.5rem)] [@media(max-height:33rem)]:mt-8 [@media(max-height:33rem)]:max-h-none">
            <TowScene label={t('hero.scene')} frame={firstFrame} />
            <p className="absolute inset-x-0 bottom-[16%] text-center font-heading text-[min(3rem,12vw)] leading-none font-extrabold tracking-tight text-primary italic opacity-0 transition-opacity duration-300 group-data-[phase=paid]:opacity-100 lg:text-8xl">
              {t('hero.story.paid')}
            </p>
          </div>
          <div className="grid h-10 place-items-center text-center text-base text-muted-foreground *:col-start-1 *:row-start-1 *:opacity-0 *:transition-opacity *:duration-200 lg:text-lg">
            <p className="group-data-[phase=wreck]:opacity-100">{t('hero.story.wreck')}</p>
            <p className="group-data-[phase=tow]:opacity-100">{t('hero.story.tow')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
