import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { parseSync } from '@slidev/parser'

const slidesRoot = path.resolve(import.meta.dir, '..', 'slides')
const decks = await readdir(slidesRoot, { withFileTypes: true })
let failed = false

for (const deck of decks) {
  if (!deck.isDirectory()) continue

  const entry = path.join(slidesRoot, deck.name, 'slides.md')
  const { slides } = parseSync(await readFile(entry, 'utf8'), entry)
  const pages = slides.flatMap((slide, index) => (slide.note?.trim() ? [index + 1] : []))

  if (pages.length > 0) {
    console.error(`slides/${deck.name}/slides.md: speaker notes on slides ${pages.join(', ')}`)
    failed = true
  }
}

if (failed) throw new Error('Keep speaker notes outside the public repository.')
console.log('No speaker notes in deck entry files.')
