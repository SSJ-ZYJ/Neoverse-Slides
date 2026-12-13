import { parseAspectRatio as parseSlidevAspectRatio } from '@slidev/parser'
import type { SlideMetadata } from '../../apps/web/app/types/slide'

function requireString(value: unknown, field: string, slug: string): string {
  if (typeof value !== 'string' || value.trim().length === 0)
    throw new Error(`slides/${slug}/slides.md: "${field}" must be a non-empty string`)
  return value.trim()
}

function optionalString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined
}

function dateString(value: unknown, field: string, slug: string): string {
  const normalized =
    value instanceof Date ? value.toISOString().slice(0, 10) : requireString(value, field, slug)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalized))
    throw new Error(`slides/${slug}/slides.md: "${field}" must use YYYY-MM-DD`)
  if (Number.isNaN(Date.parse(`${normalized}T00:00:00Z`)))
    throw new Error(`slides/${slug}/slides.md: "${field}" is not a valid calendar date`)
  return normalized
}

function parseAspectRatio(value: unknown, slug: string): number | undefined {
  if (value == null) return undefined

  const error = new Error(
    `slides/${slug}/slides.md: "aspectRatio" must be a positive number or width-to-height ratio`,
  )

  let ratio: number
  try {
    ratio = parseSlidevAspectRatio(value as string | number)
  } catch {
    throw error
  }

  if (!Number.isFinite(ratio) || ratio <= 0) throw error
  return ratio
}

function canonicalLanguage(lang: string, slug: string): string {
  try {
    const [canonical] = Intl.getCanonicalLocales(lang)
    if (!canonical)
      throw new Error(`slides/${slug}/slides.md: "lang" must be a valid BCP 47 language tag`)
    return canonical
  } catch (error) {
    if (!(error instanceof RangeError)) throw error
    throw new Error(`slides/${slug}/slides.md: "lang" must be a valid BCP 47 language tag`)
  }
}

export function parseSlideMetadata(data: Record<string, unknown>, slug: string): SlideMetadata {
  const { status } = data
  if (status !== 'draft' && status !== 'published')
    throw new Error(`slides/${slug}/slides.md: "status" must be "draft" or "published"`)

  const tags = Array.isArray(data.tags)
    ? [...new Set(data.tags.map((tag) => requireString(tag, 'tags[]', slug)))]
    : []

  const details = {
    title: requireString(data.title, 'title', slug),
    description: requireString(data.description, 'description', slug),
    date: dateString(data.date, 'date', slug),
    updated: data.updated == null ? undefined : dateString(data.updated, 'updated', slug),
    tags,
    theme: optionalString(data.theme) ?? 'neoverse',
    aspectRatio: parseAspectRatio(data.aspectRatio, slug),
    series: optionalString(data.series),
    repository: optionalString(data.repository),
    cover: optionalString(data.cover),
  }

  if (status === 'published') {
    return {
      ...details,
      status,
      author: requireString(data.author, 'author', slug),
      category: requireString(data.category, 'category', slug),
      lang: canonicalLanguage(requireString(data.lang, 'lang', slug), slug),
    }
  }

  const lang = optionalString(data.lang)
  return {
    ...details,
    status,
    author: optionalString(data.author),
    category: optionalString(data.category),
    lang: lang ? canonicalLanguage(lang, slug) : undefined,
  }
}
