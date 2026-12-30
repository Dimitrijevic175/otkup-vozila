import { routes, sectionIds } from '@/config/routes'

export const navItems = [
  { key: 'nav.vehicles', href: `${routes.home}#${sectionIds.vehicles}` },
  { key: 'nav.process', href: `${routes.home}#${sectionIds.process}` },
  { key: 'nav.about', href: `${routes.home}#${sectionIds.about}` },
  { key: 'nav.faq', href: `${routes.home}#${sectionIds.faq}` },
  { key: 'nav.reviews', href: `${routes.home}#${sectionIds.reviews}` },
  { key: 'nav.towing', href: `${routes.home}#${sectionIds.towing}` },
  { key: 'nav.contact', href: `${routes.home}#${sectionIds.contact}` },
] as const
