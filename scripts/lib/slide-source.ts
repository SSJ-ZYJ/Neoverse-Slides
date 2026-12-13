import { parseSync } from '@slidev/parser'

/**
 * Count rendered slides with Slidev's own parser.
 *
 * Hand-written scanning cannot see fenced code blocks or per-page frontmatter
 * reliably. The parser is the same one the build uses, so the count matches the
 * pages Slidev actually renders.
 */
export function countSlides(raw: string, entryPath: string): number {
  return parseSync(raw, entryPath).slides.length
}

/**
 * Client routes that need static entry points for deep links.
 *
 * Mirrors `@slidev/client/setup/routes.ts` for the default build: presenter on,
 * browser exporter on, standalone print routes off.
 */
export function getSlidevFallbackRoutes(slideCount: number): string[] {
  const pages = Array.from({ length: slideCount }, (_, index) => String(index + 1))

  return [
    ...pages,
    'entry',
    'overview',
    'export',
    'notes',
    'notes-edit',
    'presenter',
    ...pages.map((page) => `presenter/${page}`),
  ]
}
