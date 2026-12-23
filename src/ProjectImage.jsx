import React from 'react'
import images from './optimizedImagePaths'

export function imageProps(src, sizes = '100vw') {
  const image = images[src]
  return image ? { ...image, sizes: image.srcSet ? sizes : undefined } : { src }
}

export default function ProjectImage({ src, sizes, decoding = 'async', onError, ...props }) {
  function recover(event) {
    const image = event.currentTarget
    if (image.hasAttribute('srcset') && image.currentSrc && image.currentSrc !== image.src) {
      // A missing thumbnail can still be served from the full display file.
      image.removeAttribute('srcset')
    } else if (image.getAttribute('src') !== src) {
      // Browsers without WebP decoding can use the source JPEG or PNG.
      image.src = src
      image.removeAttribute('srcset')
    } else {
      onError?.(event)
    }
  }

  return <img {...imageProps(src, sizes)} {...props} draggable={false} decoding={decoding} onError={recover} />
}
