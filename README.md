# Zhuangwei Liu — Portfolio

The site brings together five independent projects, five commercial projects, Jump & Dance under Further Work and a profile. English, Simplified Chinese, Traditional Chinese and Japanese are available from the header.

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
- The hero framing in `src/styles.css` is tailored to each cover. The carousel and Selected Work open with AFTER GAMEPLAY, photograph 0176 (`interval-watch.jpg`). The preload reads the first project and its responsive sizes from `src/content.js`. Keep the sharing image in `index.html` aligned with the first cover. When reordering gallery photos, check the cover, spreads and comparison positions in `src/Case.jsx`.
- Source photographs live in `public/assets`. On macOS, install cwebp and run `python3 scripts/optimize-images.py` to regenerate responsive sizes. Keep the manifest in `src/optimizedImagePaths.js` and the newly generated content-addressed files in `public/media/v2` together. Existing full-size derivatives in `public/media/v1` are still referenced. The image component retries the display file and then the original if a smaller file fails.
- Syne (665) sets the large uppercase titles. Inter Tight (500) sets smaller headings and Inter sets body copy. These fonts and their OFL notices are in `public/fonts`. Chinese and Japanese use system sans-serif fonts.

## Appearance

The header offers System, Light and Dark. System follows the device in real time. A manual choice is saved under `portfolio-theme` and synchronised between tabs. When storage is unavailable the choice works for the open page. The head script in `index.html` sets the initial colour scheme before React mounts. Keep those theme colours in sync with `src/useTheme.js` and the theme variables in `src/styles.css`.

The dark home carousel uses five full-scene relighting edits in `public/media/relit`. After replacing a PNG, run `node scripts/night-previews.mjs` with cwebp installed. Commit the PNG and its same-dimension WebP preview together. Both layers share the framing and motion in `src/styles.css`. The original PNG fades in over the preview. The portable edition uses the embedded PNG directly.

The dark homepage preloads all five WebP previews in the document head, with high priority for the first. The carousel keeps these images mounted during swipes. An explicit browser data-saving preference skips the four background requests. Only the active slide starts a full PNG download. Selecting a project updates its title, number and links independently of network completion. When reordering the slides, update the first preload in `vite.config.js` and check the mappings in `src/nightCovers.js`.

To test a cold dark visit, hold the PNG requests open. Check that all five previews load once before any swipe, with just one PNG requested. Swipe through the entire carousel in both directions and check that the visible title opens the correct project. Release the requests and confirm the last selection remains active. A light visit or direct project link should request no night images.

The light carousel, index and case studies retain the original photography. The Peeping mask is only used in the light desktop layout. Reduced motion keeps the controls available with static images.

Check both themes on short and tall screens. Test device appearance changes, an explicit override, reload, and returning to System.

## Interaction checks

Touch and trackpad navigation use the same crossfade. Swipe quickly through the five works in each theme, reverse, then cancel a short gesture. Check that no second photograph slides into the frame. On iPhone, check the space behind the Safari toolbar with the bar expanded and collapsed. The photograph and controls stay within the small viewport while the background extends below them.

Right-click a photo, try dragging it out of a link, and long-press it on a phone. Verify that tapping still opens the right project or viewer, and that text and email links retain their normal menus. Keep interactive image overlays covered in both `src/imageProtection.js` and `src/styles.css`. These controls discourage casual saving. Screenshots and direct file access remain possible.

Run `node --test tests/trackpad.test.js` to replay rapid horizontal gestures, inertia and reversals. On a Mac trackpad, swipe three times in the same direction without waiting for the previous animation to finish. Reverse immediately. Verify that one long flick advances one work, the page still scrolls vertically, and opening a work follows the title that is currently selected.

Check the desktop and phone layouts after editing. Try dragging the cover, selecting a work on the lower-left slider, moving with the arrow keys, opening a project from each index view and returning with the browser Back button. Check that a photo can be opened, zoomed and closed with focus restored. Also test reduced motion, the six links in AFTER GAMEPLAY, the draggable comparison in Peeping and both Of Hunger colourways.
