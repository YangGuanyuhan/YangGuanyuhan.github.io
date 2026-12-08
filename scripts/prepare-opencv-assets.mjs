import { constants } from 'node:fs'
import { copyFile, mkdir, readFile, stat } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const certificate = new URL(
  '../assets/opencv/OpenCV Summer of AI 2026Guanyuhan Yang.pdf',
  import.meta.url,
)
const reviewedHash = '4336b7ded6fe12007740eb12fd1ae08f4165ea5a3cb954352c3e76977d560952'
const original = await readFile(certificate)
if (createHash('sha256').update(original).digest('hex') !== reviewedHash)
  throw new Error('Certificate differs from the reviewed original.')
const destination = new URL('../public/documents/', import.meta.url)
await mkdir(destination, { recursive: true })
const published = new URL('opencv-summer-of-ai-2026.pdf', destination)
try {
  await copyFile(certificate, published, constants.COPYFILE_EXCL)
} catch (error) {
  if (error.code !== 'EEXIST') throw error
  if (!(await readFile(published)).equals(original))
    throw new Error('Existing published certificate differs; preserve it before replacing.', {
      cause: error,
    })
}
const preview = new URL('../assets/opencv/certificate-preview.png', import.meta.url)
try {
  await stat(preview)
} catch (error) {
  if (error.code !== 'ENOENT') throw error
  const rendered = spawnSync(
    'pdftoppm',
    [
      '-f',
      '1',
      '-singlefile',
      '-scale-to',
      '1800',
      '-png',
      fileURLToPath(certificate),
      fileURLToPath(preview).replace(/\.png$/, ''),
    ],
    { encoding: 'utf8' },
  )
  if (rendered.error) throw rendered.error
  if (rendered.status !== 0)
    throw new Error(rendered.stderr || 'Certificate rendering failed.', { cause: error })
}
console.log('Reviewed certificate copied unchanged; full-page preview available in assets/opencv/.')
