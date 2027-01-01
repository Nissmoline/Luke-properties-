// Regenerates public/img from the original illustration.
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
const src = fileURLToPath(new URL('../../Luke/athens.png', import.meta.url))
const out = (n) => fileURLToPath(new URL(`../public/img/${n}`, import.meta.url))

for (const w of [768, 1536]) {
  await sharp(src).resize(w).avif({ quality: 62 }).toFile(out(`athens-${w}.avif`))
  await sharp(src).resize(w).webp({ quality: 82 }).toFile(out(`athens-${w}.webp`))
}
await sharp(src).resize(1536).png({ palette: true, quality: 85 }).toFile(out('athens.png'))

// Details of the same illustration, used beside the list of activities.
const crops = {
  sales: { left: 366, top: 560, width: 400, height: 460 },
  stays: { left: 1000, top: 130, width: 480, height: 552 },
  build: { left: 560, top: 0, width: 560, height: 644 },
}
for (const [name, box] of Object.entries(crops))
  await sharp(src).extract(box).resize(720).webp({ quality: 84 }).toFile(out(`${name}.webp`))

await sharp(src).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 84 }).toFile(out('og.jpg'))
