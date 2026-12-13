import { access, readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dir, '..')
const outputRoot = path.join(root, 'apps', 'web', '.output', 'public')
const manifestPath = path.join(root, 'apps', 'web', 'public', 'data', 'slides.json')

async function requireFile(filePath: string) {
  await access(filePath)
  console.log(`✓ ${path.relative(root, filePath)}`)
}

async function requirePortalStyleContract() {
  const nuxtAssets = path.join(outputRoot, '_nuxt')
  const vendorStylesheet = path.join(outputRoot, 'vendor', 'neoverse-ui.css')
  const portalHtml = await readFile(path.join(outputRoot, 'index.html'), 'utf8')
  const cssFiles = (await readdir(nuxtAssets))
    .filter((fileName) => fileName.endsWith('.css'))
    .map((fileName) => path.join(nuxtAssets, fileName))

  await requireFile(vendorStylesheet)
  if (!portalHtml.includes('/vendor/neoverse-ui.css')) {
    throw new Error('Portal does not reference the synchronized Neoverse UI stylesheet.')
  }

  const css = (
    await Promise.all([...cssFiles, vendorStylesheet].map((filePath) => readFile(filePath, 'utf8')))
  ).join('\n')
  const requiredMarkers = [
    '--neoverse-color-surface-canvas:',
    '--neoverse-font-family-sans:',
    '.material-glass-elevated',
    '.ui-button',
    '.ui-control-surface',
  ]

  for (const marker of requiredMarkers) {
    if (!css.includes(marker)) {
      throw new Error(
        `Portal style contract is incomplete: missing "${marker}" from the generated portal styles.`,
      )
    }
  }

  console.log('✓ Neoverse UI token/component style contract')
}

async function requirePortalGlassRuntimeContract() {
  const nuxtAssets = path.join(outputRoot, '_nuxt')
  const jsFiles = (await readdir(nuxtAssets))
    .filter((fileName) => fileName.endsWith('.js'))
    .map((fileName) => path.join(nuxtAssets, fileName))
  const javascript = (
    await Promise.all(jsFiles.map((filePath) => readFile(filePath, 'utf8')))
  ).join('\n')
  const requiredMarkers = [
    'data-neoverse-glass-renderer',
    'data-neoverse-glass-renderer-canvas',
    'material-glass-immersive',
  ]

  for (const marker of requiredMarkers) {
    if (!javascript.includes(marker)) {
      throw new Error(
        `Portal Glass runtime contract is incomplete: missing "${marker}" from the generated client bundle.`,
      )
    }
  }

  console.log('✓ Neoverse UI Glass runtime contract')
}

async function main() {
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8')) as Array<{
    slug: string
    slideCount: number
    status: 'draft' | 'published'
  }>

  const requiredFiles = [
    path.join(outputRoot, 'index.html'),
    path.join(outputRoot, 'slides', 'index.html'),
    path.join(outputRoot, 'sitemap.xml'),
    path.join(outputRoot, 'robots.txt'),
  ]

  for (const filePath of requiredFiles) {
    await requireFile(filePath)
  }

  await requirePortalStyleContract()
  await requirePortalGlassRuntimeContract()

  for (const slide of manifest.filter((entry) => entry.status === 'published')) {
    await requireFile(path.join(outputRoot, 'slides', slide.slug, 'index.html'))
    await requireFile(path.join(outputRoot, 'slides', slide.slug, 'present', 'index.html'))
    await requireFile(path.join(outputRoot, 'slides', slide.slug, 'present', '1', 'index.html'))
    await requireFile(
      path.join(outputRoot, 'slides', slide.slug, 'present', 'export', 'index.html'),
    )
    await requireFile(
      path.join(outputRoot, 'slides', slide.slug, 'present', 'overview', 'index.html'),
    )
    await requireFile(
      path.join(outputRoot, 'slides', slide.slug, 'present', 'presenter', '1', 'index.html'),
    )
    await requireFile(
      path.join(
        outputRoot,
        'slides',
        slide.slug,
        'present',
        String(slide.slideCount),
        'index.html',
      ),
    )
  }

  console.log('Static output verification passed.')
}

await main()
