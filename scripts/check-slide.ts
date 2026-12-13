import { readFile } from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import { parseSlideMetadata } from './lib/slide-metadata'

const root = path.resolve(import.meta.dir, '..')
const slug = process.argv[2]?.trim()
if (!slug) throw new Error('Usage: bun run check:slide <slug>')
const entry = path.join(root, 'slides', slug, 'slides.md')
const { data } = matter(await readFile(entry, 'utf8'))
const metadata = parseSlideMetadata(data, slug)
console.log(`Valid slide: ${slug} (${metadata.status}${metadata.lang ? `, ${metadata.lang}` : ''})`)
