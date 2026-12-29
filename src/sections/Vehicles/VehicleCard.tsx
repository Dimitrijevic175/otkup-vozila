import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'

import { cn } from '@/lib/utils'
import type { vehicleTypes } from './vehicleTypes'

interface VehicleCardProps {
  type: (typeof vehicleTypes)[number]
  index: number
  active: boolean
  onActivate: () => void
}

const sizes = '(min-width: 1280px) 40vw, (min-width: 640px) 46vw, calc(100vw - 2.5rem)'

/**
 * Phones: a sticky card that the next one slides over, leaving a sliver of each behind.
 * Wide screens: a tall panel; the active one is wider, so more of its photo shows.
 */
export function VehicleCard({ type, index, active, onActivate }: VehicleCardProps) {
  const { t } = useTranslation()

  return (
    <li
      onPointerEnter={onActivate}
      style={{ '--stack-top': `${5.75 + index * 0.75}rem` } as CSSProperties}
      className={cn(
        'relative overflow-hidden rounded-2xl border bg-card max-sm:[@media(min-height:36rem)]:sticky max-sm:[@media(min-height:36rem)]:top-(--stack-top)',
        'xl:min-w-0 xl:basis-0 xl:transition-[flex-grow] xl:duration-500 xl:ease-out-ui xl:contain-[layout_paint] motion-reduce:xl:transition-none',
        active ? 'xl:grow-[2.1]' : 'xl:grow',
      )}
    >
      {/* On wide screens the photo keeps one size and the panel uncovers it, so it is never rescaled mid-animation. */}
      <picture className="contents">
        <source type="image/avif" srcSet={type.avif} sizes={sizes} />
        <img
          src={type.src}
          srcSet={type.webp}
          sizes={sizes}
          width={1000}
          height={667}
          loading="lazy"
          alt={t(`vehicles.types.${type.id}.alt`)}
          style={{ '--focus': type.focus } as CSSProperties}
          className="aspect-3/2 w-full object-cover xl:relative xl:left-(--focus) xl:aspect-auto xl:h-96 xl:w-[calc((min(92vw,101.2rem)-3rem)*2.1/5.1)] xl:max-w-none xl:translate-x-[calc(var(--focus)*-1)]"
        />
      </picture>
      {/* Locked to the narrow panel's width, so lines never rewrap while a panel grows. */}
      <div className="flex flex-col gap-2 p-5 pb-6 xl:w-[calc((min(92vw,101.2rem)-3rem)/5.1)] xl:pb-8">
        <h3 className="text-[min(1.5rem,8vw)] leading-tight">
          {t(`vehicles.types.${type.id}.title`)}
        </h3>
        <p className="max-w-[21em] text-base text-pretty text-muted-foreground">
          {t(`vehicles.types.${type.id}.text`)}
        </p>
      </div>
    </li>
  )
}
