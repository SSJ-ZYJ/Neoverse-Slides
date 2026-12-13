import { slidesManifest } from '~/generated/slides'
import type { SlideEntry } from '~/types/slide'

export type PublishedSlide = Extract<SlideEntry, { status: 'published' }>

const catalog: readonly SlideEntry[] = slidesManifest
const slides = catalog.filter((slide) => slide.status === 'published')

export function useSlides(): { slides: readonly PublishedSlide[] } {
  return { slides }
}
