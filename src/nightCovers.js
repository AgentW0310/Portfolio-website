// Full-frame lighting studies for the home carousel only. Project pages use the photographs.
export function nightPreview(source) {
  // The portable edition already has the full image in memory.
  if (!source || !source.startsWith('/')) return undefined
  const path = source.replace('/relit/', '/relit/preview/').replace(/\.png$/, '.webp')
  // A Pages edge cached the HTML fallback at the initial 0176 URL during rollout.
  // Use the same versioned URL in the head preload and the carousel.
  return source.endsWith('/after-gameplay-0176.png') ? path + '?v=0176' : path
}

export default {
  'forbidden-fruit': '/media/relit/forbidden-fruit.png',
  'after-gameplay': '/media/relit/after-gameplay-0176.png',
  flow: '/media/relit/flow.png',
  'dantes-game': '/media/relit/dantes-game.png',
  peeping: '/media/relit/peeping.png',
}
