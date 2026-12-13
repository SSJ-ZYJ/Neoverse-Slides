import { copyFile, mkdir, readdir, readFile, rm } from 'node:fs/promises'
import path from 'node:path'
import { $ } from 'bun'
import matter from 'gray-matter'
import { parseSlideMetadata } from './lib/slide-metadata'

const root = path.resolve(import.meta.dir, '..')
const slidesRoot = path.join(root, 'slides')
const generatedRoot = path.join(root, 'apps', 'web', 'public', 'generated')
const coversRoot = path.join(generatedRoot, 'covers')
const exportsRoot = path.join(generatedRoot, 'exports')
const tempRoot = path.join(generatedRoot, '.tmp')

// The deck owns its color schema; forcing `--dark` would override light decks.
const commonExportFlags = ['--wait-until', 'networkidle']

async function exportDeck(
  entryPath: string,
  format: 'png' | 'pdf' | 'pptx',
  output: string,
  extraFlags: string[] = [],
) {
  await $`bunx slidev export ${entryPath} --format ${format} --output ${output} ${extraFlags} ${commonExportFlags}`.cwd(
    root,
  )
}

async function main() {
  const requestedSlug = process.argv[2]?.trim()
  const directories = (await readdir(slidesRoot, { withFileTypes: true })).filter(
    (entry) => !requestedSlug || entry.name === requestedSlug,
  )

  if (requestedSlug && directories.length === 0) {
    throw new Error(`Unknown slide: ${requestedSlug}`)
  }

  if (!requestedSlug) await rm(generatedRoot, { recursive: true, force: true })
  await Promise.all([
    mkdir(coversRoot, { recursive: true }),
    mkdir(exportsRoot, { recursive: true }),
    mkdir(tempRoot, { recursive: true }),
  ])

  let exported = 0

  for (const directory of directories) {
    if (!directory.isDirectory()) continue

    const slug = directory.name
    const entryPath = path.join(slidesRoot, slug, 'slides.md')
    const raw = await readFile(entryPath, 'utf8')
    const { data } = matter(raw)

    if (parseSlideMetadata(data, slug).status === 'draft') {
      console.log(`Skipping draft deck: ${slug}`)
      continue
    }

    const coverTempDir = path.join(tempRoot, slug)
    const coverPath = path.join(coversRoot, `${slug}.png`)
    const pdfPath = path.join(exportsRoot, `${slug}.pdf`)
    const pptxPath = path.join(exportsRoot, `${slug}.pptx`)

    console.log(`Exporting cover: ${slug}`)
    await exportDeck(entryPath, 'png', coverTempDir, ['--range', '1'])
    await copyFile(path.join(coverTempDir, '1.png'), coverPath)

    console.log(`Exporting PDF: ${slug}`)
    await exportDeck(entryPath, 'pdf', pdfPath)

    console.log(`Exporting PPTX: ${slug}`)
    await exportDeck(entryPath, 'pptx', pptxPath)

    exported += 1
  }

  await rm(tempRoot, { recursive: true, force: true })
  console.log(`Exported cover, PDF and PPTX for ${exported} published deck(s).`)
}

await main()
