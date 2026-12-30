import { MenuIcon, XIcon } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { navItems } from './navItems'

export function MobileMenu() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon-touch"
            className="xl:hidden"
            aria-label={t('nav.openMenu')}
          />
        }
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent
        side="top"
        showCloseButton={false}
        className="max-h-dvh overflow-y-auto overscroll-contain pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)]"
      >
        <SheetHeader className="flex-row items-center justify-between">
          <SheetTitle className="text-2xl font-extrabold italic">{t('nav.menu')}</SheetTitle>
          <SheetClose
            render={<Button variant="ghost" size="icon-touch" aria-label={t('nav.closeMenu')} />}
          >
            <XIcon />
          </SheetClose>
        </SheetHeader>
        <nav aria-label={t('nav.label')} className="flex flex-col px-4 pb-6">
          {navItems.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              onClick={() => setOpen(false)}
              className="flex min-h-13 items-center rounded-md text-xl transition-colors duration-150 active:text-highlight"
            >
              {t(key)}
            </a>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
