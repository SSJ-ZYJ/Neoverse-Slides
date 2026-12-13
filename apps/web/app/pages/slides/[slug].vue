<script setup lang="ts">
import { NuxtLink } from '#components'
import { UiAction, UiSurface, UiTag } from '@neoverse-ui/vue'
import {
  formatDeckDate,
  formatDeckLanguage,
  libraryOriginKey,
  portalCopy,
  siteConfig,
} from '~/utils/portal'

const route = useRoute()
const { public: runtime } = useRuntimeConfig()
const { slides } = useSlides()
const slide = slides.find((entry) => entry.slug === route.params.slug)
const copy = portalCopy.detail
const libraryOrigin = useState<string>(libraryOriginKey)

if (!slide)
  throw createError({ statusCode: 404, statusMessage: 'Not Found', message: copy.notFound })

useSeoMeta({
  title: `${slide.title} · ${siteConfig.name}`,
  description: slide.description,
  ogTitle: slide.title,
  ogDescription: slide.description,
  ogImage: slide.coverPath ? new URL(slide.coverPath, runtime.siteUrl).href : undefined,
})
useHead({ link: [{ rel: 'canonical', href: new URL(slide.detailPath, runtime.siteUrl).href }] })
</script>

<template>
  <main class="detail page-width">
    <header class="page-heading detail-heading">
      <UiAction :as="NuxtLink" :to="libraryOrigin" variant="ghost" size="sm" class="detail-back">
        <span aria-hidden="true">←</span> {{ copy.back }}
      </UiAction>
      <h1 :lang="slide.lang">{{ slide.title }}</h1>
      <p :lang="slide.lang">{{ slide.description }}</p>
    </header>
    <div class="detail-layout">
      <SlidePreview :slide="slide" />
      <UiSurface
        as="aside"
        surface="glass-subtle"
        class="detail-sidebar"
        aria-labelledby="detail-info"
      >
        <h2 id="detail-info">{{ copy.info }}</h2>
        <dl class="detail-facts">
          <div>
            <dt>{{ copy.author }}</dt>
            <dd>{{ slide.author }}</dd>
          </div>
          <div>
            <dt>{{ portalCopy.library.category }}</dt>
            <dd>{{ slide.category }}</dd>
          </div>
          <div>
            <dt>{{ portalCopy.library.language }}</dt>
            <dd>{{ formatDeckLanguage(slide.lang) }}</dd>
          </div>
          <div>
            <dt>{{ copy.date }}</dt>
            <dd>
              <time :datetime="slide.date">{{ formatDeckDate(slide.date) }}</time>
            </dd>
          </div>
          <div>
            <dt>{{ copy.pageCount }}</dt>
            <dd>{{ slide.slideCount }}</dd>
          </div>
          <div v-if="slide.series">
            <dt>{{ portalCopy.library.series }}</dt>
            <dd>{{ slide.series }}</dd>
          </div>
        </dl>
        <div
          v-if="slide.tags.length"
          class="tag-list"
          role="group"
          :aria-label="portalCopy.library.tags"
        >
          <UiTag v-for="tag in slide.tags" :key="tag">{{ tag }}</UiTag>
        </div>
        <section
          v-if="slide.pdfPath || slide.pptxPath || slide.repository"
          class="detail-resources"
          aria-labelledby="detail-resources"
        >
          <h3 id="detail-resources">{{ copy.resources }}</h3>
          <div class="detail-resource-links">
            <UiAction
              v-if="slide.pdfPath"
              as="a"
              :href="slide.pdfPath"
              download
              variant="secondary"
              size="sm"
            >
              PDF
            </UiAction>
            <UiAction
              v-if="slide.pptxPath"
              as="a"
              :href="slide.pptxPath"
              download
              variant="secondary"
              size="sm"
            >
              PPTX
            </UiAction>
            <UiAction
              v-if="slide.repository"
              as="a"
              :href="slide.repository"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
              :title="copy.newTab"
            >
              {{ copy.source }} <span aria-hidden="true">↗</span>
            </UiAction>
          </div>
        </section>
      </UiSurface>
    </div>
  </main>
</template>
