import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import images from './src/optimizedImagePaths.js'
import nightCovers from './src/nightCovers.js'

const first = images['/assets/projects/forbidden-fruit/gallery/07.jpg']

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'cover-preload',
      transformIndexHtml() {
        // A direct link to a different project should not download the home cover.
        return [{
          tag: 'script',
          injectTo: 'head',
          children: `if (!location.hash || location.hash === '#/') {
            const cover = document.createElement('link')
            cover.rel = 'preload'
            cover.as = 'image'
            if (document.documentElement.dataset.theme === 'dark') {
              cover.href = ${JSON.stringify(nightCovers['forbidden-fruit'])}
            } else {
              cover.href = ${JSON.stringify(first.src)}
              cover.imageSrcset = ${JSON.stringify(first.srcSet)}
              cover.imageSizes = '(max-width: 760px) max(100vw, 78svh), max(80vw, 135svh)'
            }
            cover.fetchPriority = 'high'
            document.head.appendChild(cover)
          }`,
        }]
      },
    },
  ],
})
