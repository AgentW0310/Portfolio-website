// Full-frame lighting studies for the home carousel only. Project pages use the photographs.
export function nightPreview(source) {
  // The portable edition already has the full image in memory.
  if (!source || !source.startsWith('/')) return undefined
  return source.replace('/relit/', '/relit/preview/').replace(/\.png$/, '.webp')
}

export default {
  'forbidden-fruit': '/media/relit/forbidden-fruit.png',
  'after-gameplay': '/media/relit/after-gameplay-0176.png',
  flow: '/media/relit/flow.png',
  'dantes-game': '/media/relit/dantes-game.png',
  peeping: '/media/relit/peeping.png',
}
