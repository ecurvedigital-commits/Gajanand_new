// Turns every photo in src-images/slides into 16:9 Full HD web images:
//   public/img/slides/<name>-1920.webp  (1920x1080)  desktop / large screens
//   public/img/slides/<name>-1280.webp  (1280x720)   laptops / tablets
//   public/img/slides/<name>-768.webp   (768x432)    phones
// To use better photos: drop real 1920px+ originals into src-images/slides and run `npm run images`.
import sharp from 'sharp'
import { mkdirSync, readdirSync } from 'node:fs'
import { parse } from 'node:path'

const IN = 'src-images/slides'
const OUT = 'public/img/slides'
mkdirSync(OUT, { recursive: true })

for (const file of readdirSync(IN)) {
  const { name } = parse(file)
  const meta = await sharp(`${IN}/${file}`).metadata()
  for (const w of [1920, 1280, 768]) {
    const h = Math.round((w * 9) / 16)
    await sharp(`${IN}/${file}`)
      .resize(w, h, { fit: 'cover', position: 'attention', kernel: 'lanczos3' })
      .modulate({ saturation: 1.06 })
      .sharpen({ sigma: 0.8, m1: 0.8, m2: 1.4 })
      .webp({ quality: 84, effort: 5 })
      .toFile(`${OUT}/${name}-${w}.webp`)
  }
  console.log(`${file}: source ${meta.width}x${meta.height}${meta.width < 1920 ? ' (upscaled to 1920)' : ''}`)
}
