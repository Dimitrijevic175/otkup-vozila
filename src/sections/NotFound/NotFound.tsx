import { useTranslation } from 'react-i18next'

import { ButtonLink } from '@/components/ButtonLink'
import { routes } from '@/config/routes'
import { TowScene } from '@/sections/Hero/TowScene'
import { LOADED, towStory } from '@/sections/Hero/towStory'

const frame = towStory(LOADED)

/** The hero's drawing as a still: the missing page is already on the truck. */
export function NotFound() {
  const { t } = useTranslation()

  return (
    <section className="flex min-h-[85svh] flex-col justify-between gap-12 pt-32 pb-10 lg:pt-44">
      <div className="flex flex-col items-center gap-5 px-5 text-center lg:gap-6">
        <h1 className="max-w-[9em] text-[min(3rem,13vw)] leading-[0.95] lg:max-w-none lg:text-7xl xl:text-8xl">
          {t('notFound.title')}
        </h1>
        <p className="max-w-[28em] text-lg text-pretty text-muted-foreground lg:text-xl">
          {t('notFound.text')}
        </p>
        <ButtonLink
          href={routes.home}
          size="xl"
          className="h-auto min-h-13 max-w-full py-2 whitespace-normal"
        >
          {t('notFound.home')}
        </ButtonLink>
      </div>
      <div className="h-[min(49vw,24rem)]">
        <TowScene label={t('notFound.scene')} frame={frame} />
      </div>
    </section>
  )
}
