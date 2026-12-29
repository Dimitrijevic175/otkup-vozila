/** International format without "+". */
const phone = '381692434055'

/** Exact spot of the address. An address search would show another company registered there. */
const spot = { latitude: 44.6660361, longitude: 20.3914824 }
const location = `${spot.latitude},${spot.longitude}`

export const site = {
  phone: { display: '069\u00a0243\u00a04055', href: `tel:+${phone}` },
  whatsapp: (message: string) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
  viber: `viber://chat?number=%2B${phone}`,
  spot,
  address: 'Tatjane Bošnjak 8, Čukarica, Beograd',
  mapEmbed: (language: string) =>
    `https://www.google.com/maps?q=${location}&z=15&hl=${language === 'sr' ? 'sr-Latn' : language}&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${location}`,
} as const
