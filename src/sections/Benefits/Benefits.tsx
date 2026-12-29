import { ReceiptTextIcon, ScaleIcon, TruckIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { sectionIds } from '@/config/routes'
import { Banknotes } from './Banknotes'

const benefits = [
  { key: 'valuation', Icon: ScaleIcon },
  { key: 'transport', Icon: TruckIcon },
  { key: 'costs', Icon: ReceiptTextIcon },
] as const

export function Benefits() {
  const { t } = useTranslation()

  return (
    <section
      id={sectionIds.benefits}
      aria-labelledby="benefits-title"
      className="mx-auto w-[calc(100%-2.5rem)] max-w-[101.2rem] py-20 lg:w-[92%] lg:py-32"
    >
      <h2
        id="benefits-title"
        className="mb-8 text-[min(2.25rem,10vw)] leading-none sm:text-5xl lg:mb-14 lg:text-6xl xl:text-7xl"
      >
        {t('benefits.title')}
      </h2>

      <div className="grid gap-x-16 gap-y-4 lg:grid-cols-[5fr_6fr]">
        {/* Money first: it is what the visitor came for, so it gets the only yellow surface. */}
        <div className="flex flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-primary p-6 text-primary-foreground lg:gap-16 lg:p-10">
          <Banknotes />
          <div className="flex flex-col gap-2">
            <h3 className="text-[min(2.5rem,11vw)] leading-none lg:text-6xl">
              {t('benefits.payout.title')}
            </h3>
            <p className="text-lg text-pretty lg:text-xl">{t('benefits.payout.text')}</p>
          </div>
        </div>

        <ul role="list" className="flex flex-col divide-y">
          {benefits.map(({ key, Icon }) => (
            <li
              key={key}
              className="flex flex-1 items-center gap-[min(1.25rem,5vw)] py-7 lg:gap-8 lg:py-10"
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-[min(2.25rem,10vw)] shrink-0 text-highlight lg:size-14"
              />
              <div className="flex min-w-0 flex-col gap-1.5">
                <h3 className="text-[min(1.625rem,8vw)] leading-tight lg:text-4xl">
                  {t(`benefits.${key}.title`)}
                </h3>
                <p className="max-w-[25em] text-lg text-pretty text-muted-foreground lg:text-xl">
                  {t(`benefits.${key}.text`)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
