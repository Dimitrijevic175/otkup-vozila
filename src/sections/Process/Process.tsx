import { PhoneIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ButtonLink } from '@/components/ButtonLink'
import { sectionIds } from '@/config/routes'
import { site } from '@/config/site'
import { useReachedSteps } from '@/hooks/Process/useReachedSteps'
import { cn } from '@/lib/utils'
import { CableTrack } from './CableTrack'

const steps = ['inquiry', 'offer', 'agreement', 'pickup', 'payment'] as const

export function Process() {
  const { t } = useTranslation()
  const { ref, reached } = useReachedSteps<HTMLOListElement>()

  return (
    <section
      id={sectionIds.process}
      aria-labelledby="process-title"
      className="mx-auto w-[calc(100%-2.5rem)] max-w-[101.2rem] py-20 lg:grid lg:w-[92%] lg:grid-cols-[5fr_6fr] lg:gap-16 lg:py-32"
    >
      <div className="mb-12 flex flex-col gap-4 lg:sticky lg:top-32 lg:mb-0 lg:self-start">
        <h2
          id="process-title"
          className="text-[min(2.25rem,10vw)] leading-none sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          {t('process.title')}
        </h2>
        <p className="text-lg text-pretty text-muted-foreground lg:text-xl">
          {t('process.subtitle')}
        </p>
      </div>

      {/* role="list": Safari drops list semantics when the markers are styled away. */}
      <ol ref={ref} role="list" className="relative">
        <CableTrack />
        {steps.map((step, index) => (
          <li
            key={step}
            className="group relative grid grid-cols-[min(3rem,14vw)_minmax(0,1fr)] gap-x-[min(1.25rem,5vw)] pb-14 last:pb-8 lg:gap-x-8 lg:pb-24"
          >
            {/* The cable ends at the last step. */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-0 left-0 hidden w-[min(3rem,14vw)] bg-background group-last:block"
            />
            <span
              data-step
              aria-hidden="true"
              className={cn(
                'relative flex size-[min(3rem,14vw)] items-center justify-center rounded-full border-2 bg-background font-heading text-xl font-extrabold italic transition-colors duration-200 motion-reduce:transition-none',
                index < reached && 'border-primary bg-primary text-primary-foreground',
              )}
            >
              {index + 1}
            </span>
            <div className="flex flex-col gap-2 pt-1.5 lg:pt-0.5">
              <h3 className="text-[min(1.625rem,8vw)] leading-tight lg:text-4xl">
                {t(`process.steps.${step}.title`)}
              </h3>
              <p className="max-w-[25em] text-lg text-pretty text-muted-foreground lg:text-xl">
                {t(`process.steps.${step}.text`)}
              </p>
              {step === 'inquiry' && (
                <div className="mt-3 flex w-fit max-w-full flex-col gap-3 sm:flex-row">
                  <ButtonLink
                    href={site.phone.href}
                    size="touch"
                    className="h-auto min-h-11 max-w-full py-2 whitespace-normal"
                  >
                    <PhoneIcon data-icon="inline-start" aria-hidden="true" />
                    {t('hero.call')}
                  </ButtonLink>
                  <ButtonLink
                    href={`#${sectionIds.contact}`}
                    size="touch"
                    variant="secondary"
                    className="h-auto min-h-11 max-w-full py-2 whitespace-normal"
                  >
                    {t('hero.offer')}
                  </ButtonLink>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
