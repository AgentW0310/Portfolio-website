// Include interactive layers in front of the photographs, without blocking text menus.
const artwork = 'img, .mark, .stage-hit, .stage-pictures, .plate-image, .brand-photo, .photograph, .film-stage button, .compare-view, .art-viewer__stage, .jump-art, [data-jump-plate]'
const overImage = target => target.matches?.('.stage') || target.closest?.(artwork)

document.addEventListener('contextmenu', event => {
  if (overImage(event.target)) event.preventDefault()
}, true)

document.addEventListener('dragstart', event => {
  // A browser can start a native drag on the enclosing link instead of the image.
  if (overImage(event.target) || event.target.closest?.('a')?.querySelector('img, .mark')) event.preventDefault()
}, true)

// A cancelled native drag can still generate a click when released over the link.
let press
document.addEventListener('pointerdown', event => {
  const action = event.button === 0 && overImage(event.target) && event.target.closest('a, button')
  press = action && { action, x: event.clientX, y: event.clientY }
}, true)
document.addEventListener('click', event => {
  const start = press
  press = null
  if (!start || !event.detail || !start.action.contains(event.target)) return
  if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) {
    event.preventDefault()
    event.stopPropagation()
  }
}, true)
