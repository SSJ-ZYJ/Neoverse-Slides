import path from 'node:path'
import { $ } from 'bun'

const root = path.resolve(import.meta.dir, '..')
const slug = process.argv[2]?.trim()
if (!slug) throw new Error('Usage: bun run dev:slide <slug>')
const entry = path.join(root, 'slides', slug, 'slides.md')
await $`bunx slidev ${entry}`.cwd(root)
