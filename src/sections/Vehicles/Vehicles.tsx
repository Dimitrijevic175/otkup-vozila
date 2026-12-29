import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { sectionIds } from '@/config/routes'
import { VehicleCard } from './VehicleCard'
import { vehicleTypes } from './vehicleTypes'

export function Vehicles() {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)

  return (
    <section
      id={sectionIds.vehicles}
      aria-labelledby="vehicles-title"
      className="mx-auto w-[calc(100%-2.5rem)] max-w-[101.2rem] py-20 lg:w-[92%] lg:py-32"
    >
      <div className="mb-8 flex flex-col gap-4 lg:mb-14 lg:items-center lg:text-center">
        <h2
          id="vehicles-title"
          className="text-[min(2.25rem,10vw)] leading-none sm:text-5xl lg:text-6xl"
        >
          {t('vehicles.title')}
        </h2>
        <p className="max-w-[32em] text-lg text-balance text-muted-foreground lg:text-xl">
          {t('vehicles.subtitle')}
        </p>
      </div>
      <ul className="flex flex-col gap-4 sm:grid sm:grid-cols-2 xl:flex xl:flex-row">
        {vehicleTypes.map((type, index) => (
          <VehicleCard
            key={type.id}
            type={type}
            index={index}
            active={index === active}
            onActivate={() => setActive(index)}
          />
        ))}
      </ul>
    </section>
  )
}
