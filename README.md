# Guanyuhan Yang · Portfolio

[Visit the website](https://yangguanyuhan.github.io/) · [Deployment](https://github.com/YangGuanyuhan/YangGuanyuhan.github.io/actions/workflows/deploy.yml)

A bilingual portfolio for computer vision, open-source contributions, engineering projects, and life beyond the screen. English by default, with a persistent Chinese language switch. Large Manrope headings, Inter body text, an original little-sun mark, and a vertical gallery of real photographs and live moments.

## Development

Use Node.js 24, as recorded in .nvmrc.

```sh
npm install
npm run dev
```

The local site is available at http://127.0.0.1:3000.

```sh
npm run lint
npm run check:public
npm run format:check
npm run build
npm run preview
```

## Content and design

- src/data/translations.ts: English and Chinese copy, including project translations.
- src/data/projects.ts: original project facts, metrics, technical details, and sources.
- src/data/gallery.ts: every gallery photograph and live photo, embedded vertically.
- src/data/profile.ts: personal information and portrait.
- src/styles/tokens.css: semantic colors and font families.
- src/styles/site.css: layout, components, and responsive rules.
- src/components/ui/BrandMark.tsx and public/favicon.svg: the little-sun mark.
- src/components/ui/LiveMedia.tsx: muted autoplay, looping, offscreen pause, and manual playback.

Motion powers restrained section animations. Photos and live footage retain their original color. The page follows system light/dark appearance; section motion supports Reduced Motion. As explicitly requested, the one-time title entrance and live photographs play independently of that interface preference, and live photographs provide a pause button.

### Title entrance

The opening headline rises through a mask in staggered word groups, with a brief blur-to-focus transition and a long, smooth deceleration. The name and description fade into place around it. The sequence starts automatically, plays once, settles within 1.6 seconds, and remains still when the pointer moves or the page scrolls. Both English and Chinese use the same treatment. At the owner's request, this single entrance also plays when the operating system disables general animation; the rest of the site's reduced-motion behavior is unchanged. Verify it with the browser's native media preferences as well as explicit media emulation.

The user-supplied local presentation, The Last Boring Slide, informed the large typography, masked word reveals, and fast-start / slow-stop timing. Its assets, fonts, and presentation engine are not part of the website.

This is an original CSS animation with no added dependencies or external media. Typography references consulted on GitHub:

- [React Bits](https://github.com/DavidHDev/react-bits): staggered text entrances.
- [Codrops Text Character Animations](https://github.com/codrops/TextCharacterAnimations): character-by-character reveals and spatial typography. No source from either project is bundled here.

## Asset library and OpenCV evidence

All external media sources are stored in the project’s [assets/ library](assets/README.md). AGENTS.md requires future media to enter this library before web copies are generated. Original travel and live photos are under assets/photos/; OpenCV material is under assets/opencv/.

The OpenCV project displays the supplied matching image with a full-size viewer and an OpenCV Summer of AI 2026 certificate preview linking to the complete PDF. The PDF is the exact original authorized by the user; the public-content check verifies its reviewed SHA-256.

```sh
node scripts/prepare-opencv-assets.mjs
node scripts/optimize-images.mjs opencv-matching opencv-certificate
```

## Photographs and live photos

Full originals stay in the local, Git-ignored assets/photos/ folder, moved intact from the former images/ folder. The 2026-12-08 upload is in assets/photos/20261208/: 12 original attachments, 9 unique photographs, including 8 embedded live videos. Duplicate originals are retained. Only optimized, metadata-free web photographs and the H.264/AAC video copies are published.

```sh
node scripts/optimize-images.mjs tennis-sunset snorkeling shark
node scripts/prepare-live-photos.mjs
```

The live-photo script requires ffmpeg and ffprobe. It preserves extracted original videos locally and verifies frame count and duration against each web copy. A new clone can build directly from the committed public/ resources without needing the private originals or ffmpeg.

## Deployment

A push to main runs locked dependency installation, ESLint, public-content checks, formatting, TypeScript, the Vite build, and GitHub Pages deployment. Pull requests validate without publishing. Only dist/ is deployed.

- [Design review and implementation](docs/apple-design-review.md)
- [Maintenance and visual acceptance](docs/maintenance.md)
- [Deployment and troubleshooting](docs/deployment.md)
- [Public content boundaries](docs/public-content.md)
- [Third-party notices](public/third-party-notices.txt)

Apple Design Skill was read online for this one task; it was not installed or copied into the project. No original files were deleted and no ZIP was created.
