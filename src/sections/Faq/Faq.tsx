import { PhoneIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ButtonLink } from '@/components/ButtonLink'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { sectionIds } from '@/config/routes'
import { site } from '@/config/site'

const questions = [
  'vehicles',
  'price',
  'damaged',
  'registration',
  'documents',
  'payment',
  'transport',
  'duration',
] as const

export function Faq() {
  const { t } = useTranslation()

  return (
    <section
      id={sectionIds.faq}
      aria-labelledby="faq-title"
      className="mx-auto grid w-[calc(100%-2.5rem)] max-w-[101.2rem] grid-cols-1 gap-x-16 gap-y-8 py-20 lg:w-[92%] lg:grid-cols-[5fr_6fr] lg:py-32"
    >
      <div className="flex flex-col items-start gap-4 lg:sticky lg:top-32 lg:self-start">
        <h2
          id="faq-title"
          className="text-[min(2.25rem,10vw)] leading-none sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          {t('faq.title')}
        </h2>
        <p className="text-lg text-pretty text-muted-foreground lg:text-xl">{t('faq.subtitle')}</p>
        <ButtonLink href={site.phone.href} size="touch" className="max-w-full max-[22rem]:px-3">
          <PhoneIcon data-icon="inline-start" aria-hidden="true" />
          {site.phone.display}
        </ButtonLink>
      </div>

      {/* hiddenUntilFound: the browser's own search finds text inside closed answers. */}
      <Accordion hiddenUntilFound className="border-y">
        {questions.map((key) => (
          <AccordionItem key={key} value={key}>
            <AccordionTrigger className="min-h-16 items-center gap-4 py-4 text-[min(1.125rem,8.5vw)] leading-snug **:data-[slot=accordion-trigger-icon]:size-5 lg:min-h-20 lg:text-2xl lg:**:data-[slot=accordion-trigger-icon]:size-6">
              {t(`faq.items.${key}.question`)}
            </AccordionTrigger>
            <AccordionContent className="max-w-[32em] pr-9 pb-6 text-lg text-pretty text-muted-foreground lg:text-xl">
              {t(`faq.items.${key}.answer`)}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
