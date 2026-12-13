import { copyFile, cp, mkdir, readdir, readFile, rm } from 'node:fs/promises'
import path from 'node:path'
import { $ } from 'bun'
import matter from 'gray-matter'
import { siteConfig } from '../config/site'
import { parseSlideMetadata } from './lib/slide-metadata'
import { countSlides, getSlidevFallbackRoutes } from './lib/slide-source'

const root = path.resolve(import.meta.dir, '..')
const slidesRoot = path.join(root, 'slides')
const buildForDevPublic = process.argv.includes('--dev-public')
const outputRoot = path.join(
  root,
  'apps',
  'web',
  buildForDevPublic ? 'public' : '.output/public',
  siteConfig.paths.library.slice(1),
)

async function createSlidevFallbacks(outDir: string, slideCount: number) {
  const entry = path.join(outDir, 'index.html')
  const routes = getSlidevFallbackRoutes(slideCount)

  for (const route of routes) {
    const routeDir = path.join(outDir, ...route.split('/'))
    await mkdir(routeDir, { recursive: true })
    await copyFile(entry, path.join(routeDir, 'index.html'))
  }
}

async function main() {
  const directories = await readdir(slidesRoot, { withFileTypes: true })
  if (buildForDevPublic) await rm(outputRoot, { recursive: true, force: true })
  await mkdir(outputRoot, { recursive: true })

  if (!buildForDevPublic) {
    const existingDecks = await readdir(outputRoot, { withFileTypes: true })
    await Promise.all(
      existingDecks
        .filter((entry) => entry.isDirectory())
        .map((entry) =>
          rm(path.join(outputRoot, entry.name, 'present'), { recursive: true, force: true }),
        ),
    )
  }

  let built = 0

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

    const outDir = path.join(outputRoot, slug, 'present')
    const slidevBuildDir = path.join(slidesRoot, slug, '.slidev-build')
    const base = `${siteConfig.paths.library}/${slug}/present/`

    await rm(outDir, { recursive: true, force: true })
    await rm(slidevBuildDir, { recursive: true, force: true })
    console.log(`Building ${slug} -> ${path.relative(root, outDir)}`)
    await $`bunx slidev build ${entryPath} --base ${base} --out ${slidevBuildDir}`.cwd(root)
    await mkdir(path.dirname(outDir), { recursive: true })
    await cp(slidevBuildDir, outDir, { recursive: true })
    await rm(slidevBuildDir, { recursive: true, force: true })
    await createSlidevFallbacks(outDir, countSlides(raw, entryPath))
    built += 1
  }

  console.log(`Built ${built} published deck(s).`)
}

await main()
