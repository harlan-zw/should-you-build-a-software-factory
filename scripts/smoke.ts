import assert from 'node:assert/strict'
import process from 'node:process'

type Slide = { index: number, title: string }

const base = process.argv[2] ?? 'http://127.0.0.1:3031'

async function request(path: string) {
  const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(15_000) })
  assert.equal(response.status, 200, `${path} returned ${response.status}`)
  return response
}

const slides = await (await request('/api/deck/manifest')).json() as Slide[]
assert.match(slides[0]?.title ?? '', /^Should You Build a Software Factory\?/)
for (const slide of slides)
  await request(`/${slide.index}`)
await request('/presenter/1')
await request('/overview')
await request('/live')
await request('/api/live')
assert.match(await (await request('/qr.svg')).text(), /<svg\b/)
assert.match(await (await request('/live-qr.svg')).text(), /<svg\b/)
await request('/sources/sydney/melbjs-demo.mp4')
console.log(`Checked ${slides.length} slides, live hub, notes, overview, QR codes, and demo video.`)
