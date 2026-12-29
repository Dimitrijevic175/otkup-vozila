import { StarIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { reviews } from '@/config/reviews'
import { sectionIds } from '@/config/routes'
import type { Language } from '@/i18n'
import { cn } from '@/lib/utils'

/** Unsigned reviews show only in development, marked as missing a name. */
const shown = reviews.filter(({ name }) => name || import.meta.env.DEV)

/** One review speaks loudly, the rest follow quietly. */
export function Reviews() {
  const { t, i18n } = useTranslation()
  const language: Language = i18n.resolvedLanguage === 'en' ? 'en' : 'sr'
  if (shown.length === 0) return null

  return (
    <section
      id={sectionIds.reviews}
      aria-labelledby="reviews-title"
      className="mx-auto w-[calc(100%-2.5rem)] max-w-[101.2rem] py-20 lg:w-[92%] lg:py-32"
    >
      <h2
        id="reviews-title"
        className="mb-8 text-[min(2.25rem,10vw)] leading-none sm:text-5xl lg:mb-14 lg:text-6xl xl:text-7xl"
      >
        {t('reviews.title')}
      </h2>
      <ul role="list" className="grid grid-cols-1 gap-x-16 lg:grid-cols-2">
        {shown.map(({ name, detail, rating, text }, index) => (
          <li
            key={text.sr}
            className={cn('border-t py-8 lg:py-12', index === 0 && 'lg:col-span-2')}
          >
            <figure className="flex flex-col gap-5 lg:gap-7">
              <div role="img" aria-label={t('reviews.rating', { rating })} className="flex gap-1">
                {Array.from({ length: rating }, (_, star) => (
                  <StarIcon
                    key={star}
                    aria-hidden="true"
                    className="size-5 fill-primary text-highlight lg:size-6"
                  />
                ))}
              </div>
              <blockquote
                className={cn(
                  'text-pretty wrap-anywhere',
                  index === 0
                    ? 'max-w-[24em] text-[min(1.75rem,8vw)] leading-snug font-medium lg:text-5xl lg:leading-tight'
                    : 'max-w-[32em] text-lg lg:text-2xl lg:leading-snug',
                )}
              >
                {t('reviews.quote', { text: text[language] })}
              </blockquote>
              <figcaption className="flex flex-col text-base wrap-anywhere lg:text-lg">
                <span className="font-semibold text-highlight">
                  {name || t('reviews.unsigned')}
                </span>
                {detail && <span className="text-muted-foreground">{detail}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
