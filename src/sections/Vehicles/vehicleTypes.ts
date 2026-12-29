import damagedLargeAvif from '@/assets/photos/tip-havarisana-1000.avif'
import damagedLarge from '@/assets/photos/tip-havarisana-1000.webp'
import damagedMediumAvif from '@/assets/photos/tip-havarisana-800.avif'
import damagedMedium from '@/assets/photos/tip-havarisana-800.webp'
import damagedSmallAvif from '@/assets/photos/tip-havarisana-640.avif'
import damagedSmall from '@/assets/photos/tip-havarisana-640.webp'
import workingLargeAvif from '@/assets/photos/tip-ispravna-1000.avif'
import workingLarge from '@/assets/photos/tip-ispravna-1000.webp'
import workingMediumAvif from '@/assets/photos/tip-ispravna-800.avif'
import workingMedium from '@/assets/photos/tip-ispravna-800.webp'
import workingSmallAvif from '@/assets/photos/tip-ispravna-640.avif'
import workingSmall from '@/assets/photos/tip-ispravna-640.webp'
import brokenLargeAvif from '@/assets/photos/tip-neispravna-1000.avif'
import brokenLarge from '@/assets/photos/tip-neispravna-1000.webp'
import brokenMediumAvif from '@/assets/photos/tip-neispravna-800.avif'
import brokenMedium from '@/assets/photos/tip-neispravna-800.webp'
import brokenSmallAvif from '@/assets/photos/tip-neispravna-640.avif'
import brokenSmall from '@/assets/photos/tip-neispravna-640.webp'
import unregisteredLargeAvif from '@/assets/photos/tip-bez-registracije-1000.avif'
import unregisteredLarge from '@/assets/photos/tip-bez-registracije-1000.webp'
import unregisteredMediumAvif from '@/assets/photos/tip-bez-registracije-800.avif'
import unregisteredMedium from '@/assets/photos/tip-bez-registracije-800.webp'
import unregisteredSmallAvif from '@/assets/photos/tip-bez-registracije-640.avif'
import unregisteredSmall from '@/assets/photos/tip-bez-registracije-640.webp'

/** `focus` is the horizontal point of the photo that stays in view while the wide-screen panel is narrow. */
export const vehicleTypes = [
  {
    id: 'damaged',
    src: damagedLarge,
    webp: `${damagedSmall} 640w, ${damagedMedium} 800w, ${damagedLarge} 1000w`,
    avif: `${damagedSmallAvif} 640w, ${damagedMediumAvif} 800w, ${damagedLargeAvif} 1000w`,
    focus: '75%',
  },
  {
    id: 'working',
    src: workingLarge,
    webp: `${workingSmall} 640w, ${workingMedium} 800w, ${workingLarge} 1000w`,
    avif: `${workingSmallAvif} 640w, ${workingMediumAvif} 800w, ${workingLargeAvif} 1000w`,
    focus: '14%',
  },
  {
    id: 'broken',
    src: brokenLarge,
    webp: `${brokenSmall} 640w, ${brokenMedium} 800w, ${brokenLarge} 1000w`,
    avif: `${brokenSmallAvif} 640w, ${brokenMediumAvif} 800w, ${brokenLargeAvif} 1000w`,
    focus: '15%',
  },
  {
    id: 'unregistered',
    src: unregisteredLarge,
    webp: `${unregisteredSmall} 640w, ${unregisteredMedium} 800w, ${unregisteredLarge} 1000w`,
    avif: `${unregisteredSmallAvif} 640w, ${unregisteredMediumAvif} 800w, ${unregisteredLargeAvif} 1000w`,
    focus: '4%',
  },
] as const
