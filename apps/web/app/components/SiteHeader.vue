<script setup lang="ts">
import { NuxtLink } from '#components'
import { UiSegmentedControl, UiSurface, UiTabs } from '@neoverse-ui/vue'
import { h } from 'vue'
import { portalCopy, siteConfig } from '~/utils/portal'
import { SITE_THEMES } from '~/utils/site-theme'

const route = useRoute()
const router = useRouter()
const { preference, setTheme } = useSiteTheme()
const copy = portalCopy.nav
const { home, library } = siteConfig.paths
const themeIcons = {
  system: 'M3 4h18v12H3zM8 20h8m-4-4v4',
  light:
    'M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  dark: 'M21 13.35A9 9 0 1 1 10.65 3 7 7 0 0 0 21 13.35Z',
}
const themeOptions = SITE_THEMES.map((value) => ({
  value,
  label: copy.themeOptions[value],
  icon: () =>
    h(
      'svg',
      {
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 1.8,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': true,
      },
      [h('path', { d: themeIcons[value] })],
    ),
}))

const floating = ref(false)

// Keep the switch stable around the boundary during touch and trackpad scrolling.
function syncFloating() {
  floating.value = window.scrollY > (floating.value ? 16 : 32)
}

onMounted(() => {
  syncFloating()
  window.addEventListener('scroll', syncFloating, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', syncFloating))

const options = [
  { value: home, label: copy.home },
  { value: library, label: copy.library },
]

// Detail pages belong to the library section.
function resolve(path: string): string {
  return path === home ? home : library
}

// Local state keeps the capsule moving immediately; the route catches up after.
const current = ref<string>(resolve(route.path))
watch(
  () => route.path,
  (path) => {
    current.value = resolve(path)
  },
)

function navigate(value: string) {
  current.value = value
  if (route.path !== value) void router.push(value)
}
</script>

<template>
  <header class="site-header" :data-floating="floating ? '' : undefined">
    <span class="site-header-top material-glass-subtle" aria-hidden="true" />
    <UiSurface
      :surface="floating ? 'glass-immersive' : 'none'"
      class="site-header-inner page-width"
      content-overflow="visible"
    >
      <NuxtLink class="brand" :to="home" :aria-label="siteConfig.name">
        <img class="brand-mark" src="/brand-mark.svg" width="32" height="32" alt="" />
        <span class="site-brand-name">{{ siteConfig.name }}</span>
        <span class="site-brand-short" aria-hidden="true">{{ copy.brandCompact }}</span>
      </NuxtLink>
      <nav class="site-nav" :aria-label="copy.label">
        <UiTabs
          :options="options"
          :model-value="current"
          variant="pill"
          :ariaLabel="copy.switch"
          @update:model-value="navigate"
        />
      </nav>
      <UiSegmentedControl
        class="site-theme-picker"
        :data-site-theme-preference="preference"
        :options="themeOptions"
        :model-value="preference"
        :aria-label="copy.theme"
        variant="icon"
        shape="pill"
        @update:model-value="setTheme"
      />
    </UiSurface>
  </header>
</template>
