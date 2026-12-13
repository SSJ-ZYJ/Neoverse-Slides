<script setup lang="ts">
import { libraryOriginKey, siteConfig } from '~/utils/portal'
import { SITE_THEME_STORAGE_KEY } from '~/utils/site-theme'

const { initializeTheme } = useSiteTheme()

const libraryOrigin = useState<string>(libraryOriginKey, () => siteConfig.paths.library)
const transitionPending = usePortalTransitionPending()
const { activate } = useActiveCover()
let currentTransition: ViewTransition | undefined
const supportsNativeTransition =
  import.meta.client && typeof document.startViewTransition === 'function'
const pageTransition = import.meta.client && !supportsNativeTransition ? { name: 'page' } : false

if (import.meta.client) {
  const app = useNuxtApp()
  const removeTransitionHook = app.hook('page:view-transition:start', (transition) => {
    currentTransition = transition
    transitionPending.value = true
    const finish = () => {
      if (currentTransition !== transition) return
      currentTransition = undefined
      transitionPending.value = false
    }
    void transition.finished.then(finish, finish)
  })

  const removeGuard = useRouter().beforeEach(async (to, from) => {
    const toPath = to.path.replace(/\/$/, '') || siteConfig.paths.home
    const fromPath = from.path.replace(/\/$/, '') || siteConfig.paths.home
    const fromShelf = fromPath === siteConfig.paths.home || fromPath === siteConfig.paths.library
    const toShelf = toPath === siteConfig.paths.home || toPath === siteConfig.paths.library
    const entering = typeof to.params.slug === 'string' ? to.params.slug : undefined
    const leaving = typeof from.params.slug === 'string' ? from.params.slug : undefined

    if (entering) {
      libraryOrigin.value =
        fromPath === siteConfig.paths.library
          ? `${window.location.pathname}${window.location.search}`
          : siteConfig.paths.library
    }

    // The old cover must carry its shared name before Nuxt captures the source.
    if (toPath !== fromPath) {
      activate((fromShelf && entering) || (toShelf && leaving) || undefined)
      await nextTick()
    } else if (supportsNativeTransition) {
      to.meta.viewTransition = { enabled: false }
    }
  })
  onScopeDispose(removeGuard)
  onScopeDispose(removeTransitionHook)
}

function syncTheme(event: StorageEvent) {
  if (event.key === SITE_THEME_STORAGE_KEY || event.key === null) initializeTheme()
}

onMounted(() => {
  // The head bootstrap paints the saved palette, while hydration keeps the server's control state.
  initializeTheme()
  window.addEventListener('storage', syncTheme)
})
onBeforeUnmount(() => window.removeEventListener('storage', syncTheme))
</script>

<template>
  <NuxtRouteAnnouncer />
  <SiteHeader />
  <div class="page-stage">
    <NuxtPage :transition="pageTransition" />
  </div>
  <SiteFooter />
</template>
