import { access, copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import type { SlideEntry } from '../apps/web/app/types/slide'
import { getSiteUrl, siteConfig } from '../config/site'
import { parseSlideMetadata } from './lib/slide-metadata'
import { countSlides } from './lib/slide-source'

const root = path.resolve(import.meta.dir, '..')
const slidesRoot = path.join(root, 'slides')
const publicRoot = path.join(root, 'apps', 'web', 'public')
const outputPath = path.join(publicRoot, 'data', 'slides.json')
const moduleOutputPath = path.join(root, 'apps', 'web', 'app', 'generated', 'slides.ts')

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await access(filePath)
    return true
  } catch {
    return false
  }
}

async function resolveCoverPath(
  slug: string,
  cover: string | undefined,
): Promise<string | undefined> {
  if (!cover) return undefined

  if (/^https?:\/\//i.test(cover)) return cover

  if (cover.startsWith('/')) {
    const publicPath = cover.replace(/^\/+/, '')
    if (!(await fileExists(path.join(publicRoot, publicPath))))
      throw new Error(
        `slides/${slug}/slides.md: cover "${cover}" does not exist in apps/web/public`,
      )
    return `/${publicPath.replaceAll('\\', '/')}`
  }

  const deckRoot = path.join(slidesRoot, slug)
  const sourcePath = path.resolve(deckRoot, cover)
  const relativeSource = path.relative(deckRoot, sourcePath)
  if (relativeSource.startsWith('..') || path.isAbsolute(relativeSource))
    throw new Error(`slides/${slug}/slides.md: relative cover must stay inside the deck directory`)
  if (!(await fileExists(sourcePath)))
    throw new Error(`slides/${slug}/slides.md: cover "${cover}" does not exist`)

  const extension = path.extname(sourcePath).toLowerCase()
  if (!['.png', '.jpg', '.jpeg', '.webp', '.avif', '.svg'].includes(extension))
    throw new Error(`slides/${slug}/slides.md: cover must be PNG, JPEG, WebP, AVIF, or SVG`)

  const generatedRelativePath = `generated/covers/${slug}${extension}`
  const generatedPath = path.join(publicRoot, generatedRelativePath)
  await mkdir(path.dirname(generatedPath), { recursive: true })
  await copyFile(sourcePath, generatedPath)
  return `/${generatedRelativePath}`
}

async function main() {
  const directories = await readdir(slidesRoot, { withFileTypes: true })
  const entries: SlideEntry[] = []

  for (const directory of directories) {
    if (!directory.isDirectory()) continue

    const slug = directory.name
    const entryPath = path.join(slidesRoot, slug, 'slides.md')
    const raw = await readFile(entryPath, 'utf8')
    const { data } = matter(raw)

    const metadata = parseSlideMetadata(data, slug)
    const generatedCoverRelativePath = `generated/covers/${slug}.png`
    const pdfRelativePath = `generated/exports/${slug}.pdf`
    const pptxRelativePath = `generated/exports/${slug}.pptx`
    const [customCoverPath, hasGeneratedCover, hasPdf, hasPptx] = await Promise.all([
      resolveCoverPath(slug, metadata.cover),
      fileExists(path.join(publicRoot, generatedCoverRelativePath)),
      fileExists(path.join(publicRoot, pdfRelativePath)),
      fileExists(path.join(publicRoot, pptxRelativePath)),
    ])
    const coverPath =
      customCoverPath ?? (hasGeneratedCover ? `/${generatedCoverRelativePath}` : undefined)
    const detailPath = `${siteConfig.paths.library}/${slug}/`
    entries.push({
      slug,
      ...metadata,
      slideCount: countSlides(raw, entryPath),
      detailPath,
      presentationPath: `${detailPath}present/`,
      ...(coverPath ? { coverPath } : {}),
      ...(hasPdf ? { pdfPath: `/${pdfRelativePath}` } : {}),
      ...(hasPptx ? { pptxPath: `/${pptxRelativePath}` } : {}),
    })
  }

  entries.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))

  const json = JSON.stringify(entries, null, 2)

  await mkdir(path.dirname(outputPath), { recursive: true })
  await mkdir(path.dirname(moduleOutputPath), { recursive: true })
  await writeFile(outputPath, `${json}\n`, 'utf8')
  await writeFile(
    moduleOutputPath,
    `import type { SlideEntry } from '../types/slide'\n\nexport const slidesManifest = ${json} satisfies SlideEntry[]\n`,
    'utf8',
  )

  const siteUrl = getSiteUrl(process.env.NEOVERSE_SLIDES_SITE_URL)
  const publishedEntries = entries.filter((entry) => entry.status === 'published')
  const latest = publishedEntries[0]
  const lastmod = latest?.updated ?? latest?.date
  const sitemapEntries = [
    { path: siteConfig.paths.home, lastmod },
    { path: siteConfig.paths.library, lastmod },
    ...publishedEntries.map((entry) => ({
      path: entry.detailPath,
      lastmod: entry.updated ?? entry.date,
    })),
  ]
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries.map(
      (entry) =>
        `  <url><loc>${siteUrl}${entry.path}</loc>${entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : ''}</url>`,
    ),
    '</urlset>',
    '',
  ].join('\n')
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`

  await Promise.all([
    writeFile(path.join(publicRoot, 'sitemap.xml'), sitemap, 'utf8'),
    writeFile(path.join(publicRoot, 'robots.txt'), robots, 'utf8'),
  ])

  console.log(`Generated manifest for ${entries.length} deck(s).`)
}

await main()
