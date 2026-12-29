import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** Empty in the prerendered HTML, which may be read in a later year than it was built. */
export function useCurrentYear() {
  return useSyncExternalStore(
    subscribe,
    () => String(new Date().getFullYear()),
    () => '',
  )
}
