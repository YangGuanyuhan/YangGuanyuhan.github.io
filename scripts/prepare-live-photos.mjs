import { mkdir, readFile, writeFile, readdir } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { existsSync } from 'node:fs'
import sharp from 'sharp'

const originals = new URL('../assets/photos/20261208/', import.meta.url)
const extracted = new URL('motion-originals/', originals)
const media = new URL('../public/media/', import.meta.url)
await mkdir(extracted, { recursive: true })
await mkdir(media, { recursive: true })
const seen = new Map()
const report = []
for (const file of await readdir(originals)) {
  if (!file.endsWith('.jpg')) continue
  const buffer = await readFile(new URL(file, originals))
  const hash = createHash('sha256').update(buffer).digest('hex')
  if (seen.has(hash)) {
    report.push({ file, duplicateOf: seen.get(hash), originalBytes: buffer.length })
    continue
  }
  seen.set(hash, file)
  const name = file.replace(/\.jpg$/, '').replace(/-second$/, '')
  const metadata = await sharp(buffer, { animated: true }).metadata()
  const entry = {
    file,
    name,
    originalBytes: buffer.length,
    format: metadata.format,
    pages: metadata.pages ?? 1,
  }
  const ftyp = buffer.indexOf(Buffer.from('ftyp'))
  if (ftyp > 4 && /MotionPhoto|MicroVideo/.test(buffer.toString('latin1'))) {
    const start = ftyp - 4
    const boxSize = buffer.readUInt32BE(start)
    if (boxSize < 16 || boxSize > 128) throw new Error(`Invalid embedded video header: ${file}`)
    const originalVideo = fileURLToPath(new URL(`${name}.mp4`, extracted))
    if (existsSync(originalVideo)) {
      if (!(await readFile(originalVideo)).equals(buffer.subarray(start)))
        throw new Error(`Existing extracted video differs: ${file}`)
    } else await writeFile(originalVideo, buffer.subarray(start), { flag: 'wx' })
    const probe = spawnSync(
      'ffprobe',
      [
        '-v',
        'error',
        '-count_frames',
        '-show_streams',
        '-show_format',
        '-of',
        'json',
        originalVideo,
      ],
      { encoding: 'utf8', windowsHide: true },
    )
    if (probe.status !== 0) throw new Error(`Invalid embedded video: ${file}`)
    const result = JSON.parse(probe.stdout)
    const video = result.streams.find((stream) => stream.codec_type === 'video')
    if (!video) throw new Error(`No video stream: ${file}`)
    const target = fileURLToPath(new URL(`${name}.mp4`, media))
    const ffmpeg = existsSync(target)
      ? { status: 0, stderr: '' }
      : spawnSync(
          'ffmpeg',
          [
            '-hide_banner',
            '-loglevel',
            'error',
            '-n',
            '-i',
            originalVideo,
            '-map',
            '0:v:0',
            '-map',
            '0:a?',
            '-vf',
            'scale=1280:1280:force_original_aspect_ratio=decrease:force_divisible_by=2',
            '-c:v',
            'libx264',
            '-crf',
            '21',
            '-preset',
            'medium',
            '-c:a',
            'aac',
            '-b:a',
            '128k',
            '-map_metadata',
            '-1',
            '-map_chapters',
            '-1',
            '-movflags',
            '+faststart',
            target,
          ],
          { encoding: 'utf8', windowsHide: true },
        )
    if (ffmpeg.status !== 0) throw new Error(`Web video failed: ${file}: ${ffmpeg.stderr}`)
    const webProbe = spawnSync(
      'ffprobe',
      ['-v', 'error', '-count_frames', '-show_streams', '-show_format', '-of', 'json', target],
      { encoding: 'utf8', windowsHide: true },
    )
    const webResult = JSON.parse(webProbe.stdout)
    const webVideo = webResult.streams.find((stream) => stream.codec_type === 'video')
    if (video.nb_read_frames !== webVideo.nb_read_frames)
      throw new Error(`Frame count changed: ${file}`)
    Object.assign(entry, {
      motion: true,
      frames: Number(video.nb_read_frames),
      duration: Number(result.format.duration),
      webFrames: Number(webVideo.nb_read_frames),
      webDuration: Number(webResult.format.duration),
      webWidth: webVideo.width,
      webHeight: webVideo.height,
      webBytes: Number(webResult.format.size),
      audio: result.streams.some((stream) => stream.codec_type === 'audio'),
    })
  } else entry.motion = false
  report.push(entry)
}
await writeFile(new URL('import-report.json', originals), JSON.stringify(report, null, 2) + '\n')
console.log(JSON.stringify(report, null, 2))
