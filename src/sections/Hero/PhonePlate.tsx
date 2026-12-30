import { site } from '@/config/site'

/** The phone number as a Serbian number plate. Everything is in em: the font size sets its size. */
export function PhonePlate({ className }: { className?: string }) {
  return (
    <a
      href={site.phone.href}
      className={`flex w-fit touch-manipulation overflow-hidden rounded-[0.12em] border-[0.035em] border-plate-ink bg-plate leading-none whitespace-nowrap text-plate-ink transition-[scale] duration-150 ease-out-ui outline-none select-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background active:scale-[0.98] motion-reduce:active:scale-100 ${className ?? ''}`}
    >
      <span
        aria-hidden="true"
        className="flex w-[0.46em] shrink-0 items-end justify-center bg-plate-band pb-[0.1em] text-plate"
      >
        <span className="text-[0.22em] tracking-normal">SRB</span>
      </span>{' '}
      <span className="px-[0.16em] pt-[0.07em] pb-[0.11em]">{site.phone.display}</span>
    </a>
  )
}
