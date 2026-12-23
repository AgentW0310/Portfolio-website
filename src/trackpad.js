// A horizontal wheel stream includes both finger movement and momentum.
// Accept a fresh push as the previous one slows, even without a silent gap.
const threshold = 38

export function trackpadSwipe() {
  let time = -Infinity
  let previous = 0
  let samples = 0
  let distance = 0
  let direction = 0
  let peak = 0
  let low = Infinity
  let count = 0
  let impulse = 0

  function reset() {
    samples = distance = direction = peak = count = impulse = 0
    low = Infinity
  }

  function move(delta, now) {
    const gap = now - time
    const force = Math.abs(delta)
    // A brief break separates two deliberate strokes, but a thinning tail may
    // also arrive in widely spaced events. Check that it has stopped fading.
    const faded = low <= peak * .55
    const paused = gap >= 48 && (previous < 5 || (faded && force > previous))
    // Some browsers deliver short swipes as just two packets with no tail.
    const clipped = gap >= 70 && direction && samples <= 2 && low === Infinity
    // A busy browser can deliver part of a long flick late. A smaller, same-sign
    // event after a pause can still be momentum. Keep watching for a new rise.
    const decaying = direction === Math.sign(delta) && force < previous
    if (gap < 0 || gap >= 350 || (gap >= 165 && !decaying) || paused || clipped) reset()
    time = now
    previous = force

    if (direction && Math.sign(delta) !== direction) {
      // Ignore small sign changes in the tail. A real reversal needs no pause.
      distance += delta
      if (Math.abs(distance) < 8) return 0
      delta = distance
      reset()
    }
    if (direction) {
      samples++
      distance = 0
      low = Math.min(low, force)
      // A lone outlier or two coalesced events are common during momentum.
      // Require a sustained rise above the trough before counting another swipe.
      if (faded && force >= Math.max(6, low * 1.55)) {
        count++
        impulse += delta
        if (count < 3 || Math.abs(impulse) < 48) return 0
        delta = impulse
        reset()
      } else {
        count = impulse = 0
        if (force >= peak) {
          peak = force
          low = Infinity
        }
        return 0
      }
    }
    if (distance * delta < 0 && force >= 8) distance = 0
    samples++
    distance += delta
    peak = Math.max(peak, force)
    if (Math.abs(distance) < threshold) return 0
    direction = Math.sign(distance)
    distance = 0
    return direction
  }
  return { move, reset, get distance() { return direction ? 0 : distance } }
}
