import { TowHook } from '@/components/TowHook'

/**
 * The cable beside the steps. The hook is sticky, so scrolling itself lowers it: no animation runs
 * and it works in every browser. `overflow-clip` hides the cable above the first step (`hidden`
 * would break sticky).
 */
export function CableTrack() {
  return (
    <div
      aria-hidden="true"
      className="absolute top-6 bottom-0 left-0 flex w-[min(3rem,14vw)] flex-col justify-end overflow-clip"
    >
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-border" />
      <div className="sticky bottom-[25%] h-10 shrink-0">
        <div className="absolute bottom-7 left-1/2 h-[300vh] w-1 -translate-x-1/2 cable-rope" />
        <svg
          viewBox="-32 -14 46 28"
          width={46}
          height={28}
          className="absolute bottom-1.5 left-1/2 -translate-x-1/2 rotate-90"
        >
          <TowHook />
        </svg>
      </div>
    </div>
  )
}
