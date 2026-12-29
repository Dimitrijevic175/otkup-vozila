import type { Language } from '@/i18n'

export interface Review {
  /** The client's name as they agreed to be shown. Without it the review stays off the live site. */
  name: string
  /** Optional: place and vehicle, for example "Zemun, Opel Astra". */
  detail?: string
  /** Stars out of 5, as the client gave them. */
  rating: number
  text: Record<Language, string>
}

/** Only real reviews, published with the client's permission. The first one is shown largest. */
export const reviews: Review[] = [
  {
    name: 'Dragana Jovanović',
    rating: 5,
    text: {
      sr: 'Bez ikakvog cenkanja i odugovlačenja, auto je procenjen fer, dogovor smo završili za pola sata i novac je odmah isplaćen na ruke.',
      en: 'No haggling and no stalling. The car was valued fairly, we closed the deal in half an hour and I was paid in cash right away.',
    },
  },
  {
    name: 'Aleksandar Ćetković',
    rating: 5,
    text: {
      sr: 'Najbrži i najprofesionalniji otkup automobila u gradu, ljudi su došli na adresu, odradili prepis bez stresa i ispoštovali svaku reč.',
      en: 'The fastest and most professional car buyers in town. They came to my address, handled the ownership transfer without stress and kept every word.',
    },
  },
  {
    name: 'Miloš Petković',
    rating: 5,
    text: {
      sr: 'Iako auto nije bio u savršenom stanju, dobio sam realnu ponudu i kompletnu pomoć oko papirologije, tako da imam samo reči hvale.',
      en: 'Although the car was not in perfect condition, I got a realistic offer and full help with the paperwork, so I have nothing but praise.',
    },
  },
]
