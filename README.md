# Zhuangwei Liu — Portfolio

The site brings together five independent projects, five commercial projects, three further objects and a profile. English, Simplified Chinese, Traditional Chinese and Japanese are available from the header.

## Local development

Use Node.js 20 or newer and pnpm.

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm preview
```

Cloudflare Pages builds the main branch with `pnpm build` and serves `dist/`.

For an offline review, run `pnpm portable` and open `review/Zhuangwei Liu.html` in a browser. The file includes the display photographs and fonts. The embedded film and external links require internet access. Project links can be copied on the hosted version. The review directory is ignored by Git.

## Content and media

- Edit project order, English and Simplified Chinese text, the project index and commercial image sequences in `src/content.js`. Traditional Chinese and Japanese translations and language detection are in `src/locales.js`. Additional controls are in `src/labels.js`.
- The six gestures, captions and credits are kept in `src/afterGameplay.js`. Other image descriptions are in `src/descriptions.js`.
- Keep existing hash links when changing project names. The routes include `#/projects`, `#/commercial`, `#/about`, `#/project/after-gameplay` and `#/commercial/hunger`.
- The hero framing in `src/styles.css` is tailored to each cover. If changing the first cover, update the preload in `vite.config.js` and social image in `index.html`. When reordering gallery photos, check the cover, spreads and comparison positions in `src/Case.jsx`.
- Source photographs live in `public/assets`. On macOS, install cwebp and run `python3 scripts/optimize-images.py` to regenerate responsive sizes. Keep the manifest in `src/optimizedImagePaths.js` and the newly generated content-addressed files in `public/media/v2` together. Existing full-size derivatives in `public/media/v1` are still referenced. The image component retries the display file and then the original if a smaller file fails.
- Syne (665) sets the large uppercase titles. Inter Tight (500) sets smaller headings and Inter sets body copy. These fonts and their OFL notices are in `public/fonts`. Chinese and Japanese use system sans-serif fonts.

## Appearance

The header offers System, Light and Dark. System follows the device in real time. A manual choice is saved under `portfolio-theme` and synchronised between tabs. When storage is unavailable the choice works for the open page. The head script in `index.html` sets the initial colour scheme before React mounts. Keep those theme colours in sync with `src/useTheme.js` and the theme variables in `src/styles.css`.

The dark home carousel uses five complete AI relighting edits of the corresponding photographs. Each scene in `public/media/relit` contains both the subject and the background. They move as one during entry and drag. Use `src/nightCovers.js` to map each edit to its project and `src/styles.css` to frame it on different screens. Update the preload and offline export if changing the file paths. The light carousel, index and case studies retain the original photography. The Peeping mask is only used in the light desktop layout. Reduced motion keeps the controls available with static images.

Check both themes on short and tall screens. Test device appearance changes, an explicit override, reload, and returning to System.

## Interaction checks

Check the desktop and phone layouts after editing. Try dragging the cover, selecting a work on the lower-left slider, moving with the arrow keys, opening a project from each index view and returning with the browser Back button. Check that a photo can be opened, zoomed and closed with focus restored. Also test reduced motion, the six links in AFTER GAMEPLAY, the draggable comparison in Peeping and both Of Hunger colourways.
