// Full-dimension first paints only. Never overwrite or resize the relit PNG masters.
import { execFileSync } from 'node:child_process'
import { mkdirSync, statSync } from 'node:fs'
import covers, { nightPreview } from '../src/nightCovers.js'

mkdirSync('public/media/relit/preview', { recursive: true })
for (const source of Object.values(covers)) {
  const target = 'public' + nightPreview(source).split('?')[0]
  execFileSync(process.env.CWEBP || 'cwebp', [
    '-quiet', '-m', '6', '-sharp_yuv', '-metadata', 'icc', '-q', '82',
    'public' + source, '-o', target,
  ])
  console.log(target, statSync(target).size)
}
