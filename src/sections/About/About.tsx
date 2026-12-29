import { useTranslation } from 'react-i18next'

import carLine from '@/assets/brand/linija-auta.svg'
import { sectionIds } from '@/config/routes'
import { useSeen } from '@/hooks/shared/useSeen'
import { cn } from '@/lib/utils'

/** Text only on purpose: stock photos here would pass off strangers as the client's team. */
export function About() {
  const { t } = useTranslation()
  const { ref, seen } = useSeen<HTMLDivElement>(0.5)

  return (
    <section
      id={sectionIds.about}
      aria-labelledby="about-title"
      className="mx-auto w-[calc(100%-2.5rem)] max-w-[101.2rem] py-20 lg:w-[92%] lg:py-32"
    >
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[5fr_6fr]">
        <h2
          id="about-title"
          className="text-[min(2.25rem,10vw)] leading-none sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          {t('about.title')}
        </h2>
        <div className="flex flex-col gap-8 lg:gap-14">
          <p className="text-[min(1.5rem,7vw)] leading-snug font-medium text-pretty lg:text-4xl">
            {t('about.lead')}
          </p>
          <div className="grid gap-8 text-lg text-pretty text-muted-foreground lg:text-xl xl:grid-cols-2 xl:gap-12">
            <p>{t('about.goal')}</p>
            <div className="flex flex-col gap-2">
              <h3 className="text-[min(1.625rem,8vw)] leading-tight text-foreground">
                {t('about.whyTitle')}
              </h3>
              <p>{t('about.why')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Set like the logo: the car's line over the words. It is drawn once, left to right. */}
      <div
        ref={ref}
        className="mt-20 flex flex-col items-center gap-4 text-center lg:mt-32 lg:gap-8"
      >
        <img
          src={carLine}
          alt=""
          width={2684}
          height={520}
          loading="lazy"
          className={cn(
            'h-auto w-full max-w-5xl transition-[clip-path] duration-1000 ease-in-out-ui motion-reduce:transition-none',
            seen
              ? '[clip-path:inset(0)]'
              : '[clip-path:inset(0_100%_0_0)] motion-reduce:[clip-path:inset(0)]',
          )}
        />
        <p className="font-heading text-[min(2.5rem,11vw)] leading-none font-extrabold tracking-tight text-balance italic lg:text-7xl">
          {t('about.motto')}
        </p>
      </div>
    </section>
  )
}
