# Zhuangwei Liu — Portfolio

Portfolio website for Zhuangwei Liu, a jewelry, accessory and product designer and contemporary artist.

## Development

```bash
pnpm install
pnpm dev
```

## Production build

```bash
pnpm build
```

The generated site is written to `dist/`.

## Photography and fonts

The site prefers compressed same-origin WebP copies for large images and falls back to the existing image URL if a copy fails. Source photographs in `public/assets` are not changed. On macOS, install `cwebp` and run `python3 scripts/optimize-images.py` when adding large photographs. Commit the generated images and path list together. If replacing an existing derivative, update its asset version to avoid serving the previously cached file.

Inter and Manrope Latin WOFF2 subsets are self-hosted; their OFL notices are in `public/fonts`. Chinese and Japanese text use the visitor's system fonts rather than requesting a third-party font stylesheet.

## Deployment

The website is deployed through Cloudflare Pages from the `main` branch.

- Build command: `pnpm build`
- Build output directory: `dist`
- Node.js version: 20 or newer

