import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

// Generate web copies without changing the original photographs.
const destination = new URL('../public/images/', import.meta.url)
await mkdir(destination, { recursive: true })
const photographs = [
  { name: 'diving', path: '../assets/originals/diving.jpg' },
  { name: 'ski', path: '../assets/originals/ski.jpg' },
  { name: 'portrait', path: '../assets/photos/mmexport1736986253924.jpg' },
  { name: 'ocean', path: '../assets/photos/1788859614467.jpg' },
  { name: 'exhibition', path: '../assets/photos/1788859614490.jpg' },
  { name: 'tennis-sunset', path: '../assets/photos/20261208/tennis-sunset.jpg' },
  { name: 'snorkeling', path: '../assets/photos/20261208/snorkeling.jpg' },
  { name: 'shark', path: '../assets/photos/20261208/shark.jpg', widths: [480, 960, 1600] },
  { name: 'sphinx', path: '../assets/photos/20261208/sphinx.jpg', widths: [480, 960, 1600] },
  { name: 'reef-fish', path: '../assets/photos/20261208/reef-fish.jpg', widths: [480, 960, 1600] },
  {
    name: 'sardine-dive',
    path: '../assets/photos/20261208/sardine-dive.jpg',
    widths: [480, 960, 1600],
  },
  {
    name: 'underwater-cave',
    path: '../assets/photos/20261208/underwater-cave.jpg',
    widths: [480, 960, 1600],
  },
  { name: 'clownfish', path: '../assets/photos/20261208/clownfish.jpg', widths: [480, 960, 1600] },
  {
    name: 'coral-garden',
    path: '../assets/photos/20261208/coral-garden.jpg',
    widths: [480, 960, 1600],
  },
]
photographs.push(
  {
    name: 'opencv-matching',
    path: '../assets/opencv/easy_hard.jpg',
    widths: [480, 960, 1600],
    quality: 92,
  },
  {
    name: 'opencv-certificate',
    path: '../assets/opencv/certificate-preview.png',
    widths: [480, 960, 1600],
    quality: 92,
  },
)
const requested = new Set(process.argv.slice(2))
const selected = requested.size
  ? photographs.filter(({ name }) => requested.has(name))
  : photographs
for (const { name, path, widths = [480, 960], quality = 84 } of selected) {
  const source = fileURLToPath(new URL(path, import.meta.url))
  for (const width of widths) {
    const suffix = width === 480 ? '-small' : width === 1600 ? '-large' : ''
    const target = fileURLToPath(new URL(`${name}${suffix}.webp`, destination))
    const result = await sharp(source)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toFile(target)
    console.log(
      `${name}${suffix}.webp: ${result.width}×${result.height}, ${Math.round(result.size / 1024)} KB`,
    )
  }
}
