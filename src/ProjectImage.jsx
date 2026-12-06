import React from 'react'
import optimizedImagePaths from './optimizedImagePaths'

const optimized = new Set(optimizedImagePaths)

export default function ProjectImage({ src, decoding = 'async', ...props }) {
  const variant = optimized.has(src) ? '/media/v1/' + src.slice('/assets/'.length) + '.webp' : null
  const fallback = variant ? (event) => {
    const image = event.currentTarget
    if (image.getAttribute('src') !== src) image.src = src
  } : undefined

  return <img {...props} src={variant || src} decoding={decoding} onError={fallback} />
}
