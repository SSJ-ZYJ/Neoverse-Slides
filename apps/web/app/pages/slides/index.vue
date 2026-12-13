<script setup lang="ts">
import { NuxtLink } from '#components'
import {
  UiButton,
  UiEmptyState,
  UiField,
  UiInput,
  UiSelect,
  UiSurface,
  UiTag,
} from '@neoverse-ui/vue'
import type { LocationQuery } from 'vue-router'
import { formatDeckDate, formatDeckLanguage, portalCopy, siteConfig } from '~/utils/portal'

const route = useRoute()
const router = useRouter()
const { slides } = useSlides()
const copy = portalCopy.library
const title = `${portalCopy.nav.library} · ${siteConfig.name}`
useSeoMeta({ title, ogTitle: title })

const sortOptions = [
  { value: 'newest', label: copy.newest },
  { value: 'oldest', label: copy.oldest },
  { value: 'title', label: copy.title },
] as const

function readFilters(query: LocationQuery) {
  const get = (key: string) => {
    const value = query[key]
    return typeof value === 'string' ? value : ''
  }
  return {
    q: get('q'),
    category: get('category'),
    tag: get('tag'),
    lang: get('lang'),
    series: get('series'),
    sort: sortOptions.find(({ value }) => value === get('sort'))?.value ?? 'newest',
  }
}

const filters = reactive(
  readFilters(import.meta.server || useNuxtApp().isHydrating ? {} : route.query),
)
const keys = Object.keys(filters) as (keyof typeof filters)[]
const collator = new Intl.Collator(siteConfig.locale)
const sorted = (values: Iterable<string>) => [...new Set(values)].sort(collator.compare)
const tags = sorted(slides.flatMap((slide) => slide.tags))
const categories = sorted(slides.map((slide) => slide.category))
const languages = sorted(slides.map((slide) => slide.lang))
const series = sorted(slides.flatMap((slide) => (slide.series ? [slide.series] : [])))
const toOptions = (values: string[], all: string, label = (value: string) => value) => [
  { value: '', label: all },
  ...values.map((value) => ({ value, label: label(value) })),
]
const facets = [
  { key: 'category', label: copy.category, options: toOptions(categories, copy.allCategories) },
  {
    key: 'lang',
    label: copy.language,
    options: toOptions(languages, copy.allLanguages, formatDeckLanguage),
  },
  { key: 'series', label: copy.series, options: toOptions(series, copy.allSeries) },
] as const
// `toOptions` prepends the "all" entry, so a facet needs one real value on top
// of it. Series stays visible with a single value because it still groups decks.
const MIN_FACET_VALUES = 2
const MIN_SERIES_VALUES = 1

const visibleFacets = computed(() =>
  facets.filter(({ key, options }) => {
    if (filters[key]) return true
    const values = options.length - 1
    return values >= (key === 'series' ? MIN_SERIES_VALUES : MIN_FACET_VALUES)
  }),
)

const filterIsActive = computed(() =>
  keys.some((key) => (key === 'sort' ? filters.sort !== 'newest' : Boolean(filters[key]))),
)
const searchText = slides.map((slide) =>
  [slide.title, slide.description, slide.author, slide.category, slide.series, ...slide.tags]
    .join(' ')
    .toLocaleLowerCase(siteConfig.locale),
)
const matches = computed(() => {
  const { category, lang, tag, series, sort } = filters
  const term = filters.q.trim().toLocaleLowerCase(siteConfig.locale)
  const result = slides.filter(
    (slide, index) =>
      (!category || slide.category === category) &&
      (!lang || slide.lang === lang) &&
      (!series || slide.series === series) &&
      (!tag || slide.tags.includes(tag)) &&
      (!term || searchText[index]?.includes(term)),
  )
  if (sort === 'oldest') return result.sort((a, b) => a.date.localeCompare(b.date))
  if (sort === 'title') return result.sort((a, b) => collator.compare(a.title, b.title))
  return result
})

function readRouteFilters(query: LocationQuery) {
  const next = readFilters(query)
  if (next.q === filters.q.trim()) next.q = filters.q
  Object.assign(filters, next)
}

onMounted(() => readRouteFilters(route.query))
watch(() => route.query, readRouteFilters)
watch(filters, () => {
  if (router.currentRoute.value.path !== route.path) return
  const query = { ...route.query }
  let changed = false
  for (const key of keys) {
    const value = key === 'sort' && filters.sort === 'newest' ? '' : filters[key].trim()
    if (value === (query[key] ?? '')) continue
    changed = true
    if (value) query[key] = value
    else delete query[key]
  }
  if (changed) void router.replace({ query })
})

function selectSort(value: string | number) {
  const option = sortOptions.find((option) => option.value === value)
  if (option) filters.sort = option.value
}

function resetFilters() {
  Object.assign(filters, readFilters({}))
}
</script>

<template>
  <main class="library page-width">
    <header class="page-heading">
      <h1>{{ portalCopy.nav.library }}</h1>
    </header>

    <div class="library-layout">
      <UiSurface
        as="aside"
        surface="glass-subtle"
        class="library-filters"
        :aria-label="copy.filters"
        content-overflow="visible"
      >
        <div class="library-filter-heading">
          <h2>{{ copy.filters }}</h2>
          <UiButton v-if="filterIsActive" variant="ghost" size="sm" @click="resetFilters">
            {{ copy.clear }}
          </UiButton>
        </div>
        <UiInput
          v-model="filters.q"
          type="search"
          :aria-label="copy.search"
          :placeholder="copy.placeholder"
          autocomplete="off"
        />
        <div class="library-selects">
          <UiField
            v-for="facet in visibleFacets"
            :key="facet.key"
            v-slot="{ controlAttrs }"
            :control-id="`slide-${facet.key}`"
            :label="facet.label"
          >
            <UiSelect
              v-bind="controlAttrs"
              :model-value="filters[facet.key]"
              :options="facet.options"
              @update:model-value="filters[facet.key] = String($event)"
            />
          </UiField>
          <UiField v-slot="{ controlAttrs }" control-id="slide-sort" :label="copy.sort">
            <UiSelect
              v-bind="controlAttrs"
              :model-value="filters.sort"
              :options="sortOptions"
              @update:model-value="selectSort"
            />
          </UiField>
        </div>
        <div v-if="tags.length" class="library-topics" role="group" :aria-label="copy.tags">
          <p>{{ copy.tags }}</p>
          <div class="tag-list">
            <UiTag
              v-for="tag in tags"
              :key="tag"
              interactive
              :selected="filters.tag === tag"
              @update:selected="filters.tag = $event ? tag : ''"
              >{{ tag }}</UiTag
            >
          </div>
        </div>
      </UiSurface>

      <section class="library-results" :aria-label="portalCopy.nav.library">
        <p class="library-summary" role="status" aria-live="polite" aria-atomic="true">
          {{ copy.results(matches.length) }}
        </p>
        <ul v-if="matches.length" class="deck-list">
          <li v-for="slide in matches" :key="slide.slug">
            <UiSurface
              :as="NuxtLink"
              :to="slide.detailPath"
              class="deck-row ui-surface-interactive"
              surface="glass-subtle"
              content-overflow="visible"
            >
              <SlideCover :slide="slide" />
              <div class="deck-row-copy">
                <div class="deck-meta">
                  <span>{{ slide.category }}</span>
                  <time :datetime="slide.date">{{ formatDeckDate(slide.date) }}</time>
                </div>
                <h2 :lang="slide.lang">{{ slide.title }}</h2>
                <p :lang="slide.lang">{{ slide.description }}</p>
              </div>
              <span class="deck-row-arrow" aria-hidden="true">↗</span>
            </UiSurface>
          </li>
        </ul>
        <UiEmptyState
          v-else
          variant="outlined"
          :title="filterIsActive ? copy.noMatches : copy.noSlides"
        />
      </section>
    </div>
  </main>
</template>
