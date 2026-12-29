/** SVG group: a tow hook pointing along +x, its throat closing around the ring at (0, 0). */
export function TowHook() {
  return (
    <>
      <path d="M-30 0h8" className="stroke-cable-strand" strokeWidth="5" />
      <circle cx="-18" r="4" className="fill-machine stroke-machine-line" strokeWidth="3" />
      <path
        d="M-14 0C-8 -9 6 -10 8 -1C9 6 1 10 -4 5"
        className="fill-none stroke-machine-line"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </>
  )
}
