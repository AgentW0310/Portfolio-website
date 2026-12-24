// A single file for offline review. Keep it out of the published dist directory.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import baseImages from '../src/optimizedImagePaths.js'
import { jumpImage } from '../src/jumpData.js'

function embed(path, type) {
  return 'data:' + type + ';base64,' + readFileSync(path).toString('base64')
}

// Reuse the display copy across all sizes and duplicate covers in the offline file.
const files = new Map()
const images = { ...baseImages }
for (const file of readdirSync('public/media/jump-and-dance')) {
  if (!file.endsWith('.webp') || file.endsWith('-preview.webp')) continue
  const src = jumpImage(file.slice(0, -5))
  images[src] = { src }
}
for (const [key, item] of Object.entries(images)) {
  if (!files.has(item.src)) {
    const type = item.src.endsWith('.webp') ? 'image/webp' : item.src.endsWith('.png') ? 'image/png' : 'image/jpeg'
    files.set(item.src, embed('public' + item.src, type))
  }
}
const unique = [...files.keys()]
const mappings = Object.fromEntries(Object.entries(images).map(([key, image]) =>
  [key, {width: image.width, height: image.height, src: unique.indexOf(image.src)}]))

const { output } = await build({
  configFile: false,
  plugins: [
    react(),
    {
      name: 'offline-media',
      transform(_code, id) {
        if (!id.endsWith('/optimizedImagePaths.js')) return
        return 'const data=' + JSON.stringify(mappings) + ';' +
          'for (const item of Object.values(data)) item.src=window.portfolioPictures[item.src]; export default data'
      },
    },
  ],
  build: {
    write: false, cssCodeSplit: false, assetsInlineLimit: 100000,
    rollupOptions: { input: 'src/main.jsx', output: { format: 'iife', inlineDynamicImports: true } },
  },
})
const js = output.find(asset => asset.type === 'chunk').code.replaceAll('</script', '<\\/script')
  .replace(/\/media\/relit\/[\w-]+\.png/g, url => embed('public' + url, 'image/png'))
const css = output.find(asset => asset.fileName.endsWith('.css')).source
  .replace(/\/fonts\/[\w.-]+\.woff2/g, url => embed('public' + url, 'font/woff2'))
  .replaceAll('/media/peeping-day-mask.png', url => embed('public' + url, 'image/png'))
const head = readFileSync('index.html','utf8').split('    <script type="module"')[0]
  .replace(/<link rel="preload"[^>]+>/g, '')
  .replace(/\/(?:favicon(?:-dark)?\.svg|favicon-32\.png|apple-touch-icon\.png)(?:\?v=zl2)?/g,
    url => embed('public' + url.split('?')[0], url.includes('.svg') ? 'image/svg+xml' : 'image/png'))
  .replace('index, follow','noindex, nofollow')
  .replace('  </head>', '    <style>' + css + '</style>\n  </head>')
const license = ['public/fonts/inter-OFL.txt', 'public/fonts/syne-OFL.txt', 'public/fonts/inter-tight-OFL.txt']
  .map(file => readFileSync(file, 'utf8')).join('\n')
mkdirSync('review', {recursive:true})
writeFileSync('review/Zhuangwei Liu.html',
  head + '<script>window.portfolioPictures=' + JSON.stringify([...files.values()]) + '</script>\n' +
  '<script>' + js + '</script>\n</body></html>\n<!-- ' + license + ' -->\n')
console.log('Saved review/Zhuangwei Liu.html')
