import { useTranslation } from 'react-i18next'

import { site } from '@/config/site'
import { photoCredits } from './photoCredits'

const sections = [
  'operator',
  'offer',
  'content',
  'data',
  'language',
  'analytics',
  'map',
  'rights',
] as const

const link = 'underline underline-offset-3 hover:text-foreground'

export function Legal() {
  const { t } = useTranslation()
  const details = { address: site.address, phone: site.phone.display }

  return (
    <article className="mx-auto flex w-[calc(100%-2.5rem)] max-w-[44rem] flex-col gap-10 pt-32 pb-20 text-lg wrap-anywhere text-muted-foreground lg:pt-44 lg:pb-32">
      <h1 className="text-[min(2.25rem,10vw)] leading-none text-balance text-foreground sm:text-5xl lg:text-6xl">
        {t('legal.title')}
      </h1>
      {sections.map((key) => (
        <section key={key} className="flex flex-col gap-2">
          <h2 className="text-[min(1.5rem,7vw)] leading-tight text-foreground">
            {t(`legal.sections.${key}.title`)}
          </h2>
          <p className="text-pretty">{t(`legal.sections.${key}.text`, details)}</p>
        </section>
      ))}
      {/* Required by the photos' licences. Source list: docs/foto-izvori.md */}
      <section className="flex flex-col gap-2">
        <h2 className="text-[min(1.5rem,7vw)] leading-tight text-foreground">
          {t('legal.photosTitle')}
        </h2>
        <p className="text-pretty">{t('legal.photos')}</p>
        <ul className="flex flex-col gap-2">
          {photoCredits.map(({ title, author, source, licence, licenceUrl }) => (
            <li key={source}>
              <a href={source} className={link}>
                {title}
              </a>
              , {author},{' '}
              <a href={licenceUrl} className={link}>
                {licence}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
