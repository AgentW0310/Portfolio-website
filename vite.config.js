import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import images from './src/optimizedImagePaths.js'
import nightCovers, { nightPreview } from './src/nightCovers.js'

const first = images['/assets/projects/forbidden-fruit/gallery/07.jpg']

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
            cover.id = 'home-cover-preload'
            cover.rel = 'preload'
            cover.as = 'image'
            cover.fetchPriority = 'high'
            if (document.documentElement.dataset.theme === 'dark') {
              cover.href = ${JSON.stringify(nightPreview(nightCovers['forbidden-fruit']))}
              document.head.appendChild(cover)
              const full = cover.cloneNode()
              full.id = 'home-full-preload'
              full.href = ${JSON.stringify(nightCovers['forbidden-fruit'])}
              full.fetchPriority = 'low'
              document.head.appendChild(full)
            } else {
              cover.href = ${JSON.stringify(first.src)}
              cover.imageSrcset = ${JSON.stringify(first.srcSet)}
              cover.imageSizes = '(max-width: 760px) max(100vw, 78svh), max(80vw, 135svh)'
              document.head.appendChild(cover)
            }
          }</script>`
        return html.replace('<!-- preload-home-cover -->', preload)
      },
    },
  ],
})
