/**
 * The towing story as pure geometry: progress (0 to 1) in, SVG transforms out.
 * Units are SVG units, the road is y = 0 and y grows downwards. The car's origin is where its rear
 * wheel touches the ground, the truck's is under the rear end of its bed.
 */
const WHEELBASE = 210
const CAR_NOSE = { x: 254, y: -48 }
const DECK = -84
const PIVOT = { x: 150, y: -66 }
const SLIDE = 140
/** Where the truck stops for the car, and how far along the bed the car's rear wheel ends up. */
const PARKED = 433
const LOADED_AT = 70
const WINCH = { x: 398, y: DECK - 44 }
/** The tilt at which the rear end of the slid-out bed touches the road. */
const TILT = 0.275
/** The way home, and how much the picture shrinks so the house fits beside the truck on a phone. */
const TRIP = 2400
const ZOOM_OUT = 0.22
/** The city is far away: it moves at half the road's speed and is left behind before the house. */
const CITY_LAG = 0.5

/** Left wall of the house: the truck stops with its cab in front of it. */
export const HOUSE_X = PARKED + TRIP + 462

type Point = { x: number; y: number }
type Ease = (t: number) => number

const inOut: Ease = (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2)
const out: Ease = (t) => 1 - (1 - t) ** 2
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const span = (p: number, from: number, to: number, ease: Ease = inOut) =>
  ease(Math.min(1, Math.max(0, (p - from) / (to - from))))
const deg = (rad: number) => (rad * 180) / Math.PI
const n = (value: number) => value.toFixed(2)

/** A point on the bed, in road coordinates. `k` is how far the bed is lowered. */
function onBed({ x, y }: Point, truck: number, k: number): Point {
  const angle = TILT * k
  const dx = x - SLIDE * k - PIVOT.x
  const dy = y - PIVOT.y
  return {
    x: truck + PIVOT.x + dx * Math.cos(angle) + dy * Math.sin(angle),
    y: PIVOT.y - dx * Math.sin(angle) + dy * Math.cos(angle),
  }
}

const foot = onBed({ x: 0, y: DECK }, PARKED, 1)
const rampEnd = onBed({ x: LOADED_AT, y: DECK }, PARKED, 1).x
const surface = (x: number) => Math.min(0, foot.y - (x - foot.x) * Math.tan(TILT))

/** Progress at which the car sits on the truck, ready to leave. */
export const LOADED = 0.63

export type TowFrame = ReturnType<typeof towStory>

export function towStory(p: number) {
  const drive = span(p, 0.65, 0.96)
  const truck = PARKED + 1100 * (1 - span(p, 0, 0.21, out)) + TRIP * drive
  const lowered = span(p, 0.18, 0.28) - span(p, 0.53, 0.62)
  const hooked = span(p, 0.27, 0.35)
  const pulled = span(p, 0.36, 0.53)
  const camera = 95 + 240 * span(p, 0, 0.24) + 388 * span(p, 0.36, 0.62) + (TRIP + 87) * drive
  const zoom = 1 - ZOOM_OUT * span(p, 0.65, 0.9)

  let rear: Point
  let angle: number
  if (pulled < 1) {
    const x = lerp(0, rampEnd, pulled)
    const front = x + WHEELBASE * Math.cos(x > foot.x ? TILT : 0)
    rear = { x, y: surface(x) }
    angle = Math.atan2(surface(front) - rear.y, front - x)
  } else {
    rear = onBed({ x: LOADED_AT, y: DECK }, truck, lowered)
    angle = -TILT * lowered
  }
  const nose = {
    x: rear.x + CAR_NOSE.x * Math.cos(angle) - CAR_NOSE.y * Math.sin(angle),
    y: rear.y + CAR_NOSE.x * Math.sin(angle) + CAR_NOSE.y * Math.cos(angle),
  }
  const winch = onBed(WINCH, truck, lowered)
  const hook = { x: lerp(winch.x, nose.x, hooked), y: lerp(winch.y, nose.y, hooked) }
  const cableAngle = Math.atan2(nose.y - winch.y, nose.x - winch.x)

  return {
    world: `scale(${zoom.toFixed(4)}) translate(${n(-camera)} 0)`,
    city: `translate(${n(camera * CITY_LAG)} 0)`,
    truck: `translate(${n(truck)} 0)`,
    bed: `rotate(${n(-deg(TILT * lowered))} ${PIVOT.x} ${PIVOT.y}) translate(${n(-SLIDE * lowered)} 0)`,
    car: `translate(${n(rear.x)} ${n(rear.y)}) rotate(${n(deg(angle))})`,
    cable: `M${n(winch.x)} ${n(winch.y)}L${n(hook.x)} ${n(hook.y)}`,
    hook: `translate(${n(hook.x)} ${n(hook.y)}) rotate(${n(deg(cableAngle))})`,
    carWheel: `rotate(${n(deg((pulled * rampEnd) / 29))})`,
    truckWheel: `rotate(${n(deg(truck / 30))})`,
    phase: p < 0.93 ? 'road' : 'home',
  }
}
