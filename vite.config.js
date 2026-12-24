import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copy, heroSizes } from './src/content.js'
import images from './src/optimizedImagePaths.js'
import nightCovers, { nightPreview } from './src/nightCovers.js'
import { jumpCover, jumpHref, jumpImage, jumpPreview } from './src/jumpData.js'

const opening = copy.en.projects[0]
const first = images[opening.hero]
const firstNight = nightCovers[opening.id]
const otherPreviews = Object.values(nightCovers).filter(path => path !== firstNight).map(nightPreview)

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'cover-preload',
      transformIndexHtml(html) {
        // A direct link to a different project should not download the home cover.
        // Run right after the theme decision. A script after the stylesheet waits for CSS.
        const preload = `<script>if (!location.hash || location.hash === '#/') {
            const cover = document.createElement('link')
            cover.rel = 'preload'
            cover.as = 'image'
            cover.fetchPriority = 'high'
            if (document.documentElement.dataset.theme === 'dark') {
              cover.href = ${JSON.stringify(nightPreview(firstNight))}
              document.head.appendChild(cover)
              // Start every preview before the app mounts. The active slide requests its own PNG.
              if (!navigator.connection?.saveData) {
                for (const href of ${JSON.stringify(otherPreviews)}) {
                  const preview = cover.cloneNode()
                  preview.href = href
                  preview.fetchPriority = 'low'
                  document.head.appendChild(preview)
                }
              }
            } else {
              cover.id = 'home-cover-preload'
              cover.href = ${JSON.stringify(first.src)}
              cover.imageSrcset = ${JSON.stringify(first.srcSet)}
              cover.imageSizes = ${JSON.stringify(heroSizes(opening.id))}
              document.head.appendChild(cover)
            }
          } else if (location.hash === '${jumpHref}' || location.hash === '#/further-work') {
            const cover = document.createElement('link')
            cover.rel = 'preload'
            cover.as = 'image'
            cover.fetchPriority = 'high'
            cover.href = location.hash === '${jumpHref}'
              ? (navigator.connection?.saveData ? '${jumpImage(jumpCover)}' : '${jumpPreview}')
              : '${jumpImage('flight')}'
            document.head.appendChild(cover)
          }</script>`
        return html.replace('<!-- preload-home-cover -->', preload)
      },
    },
  ],
})
