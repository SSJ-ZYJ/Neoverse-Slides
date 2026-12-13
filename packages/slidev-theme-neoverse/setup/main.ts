import { installFocusModality } from '@neoverse-ui/overlay-runtime'
import { useDarkMode } from '@slidev/client'
import type { AppContext } from '@slidev/types'
import { watch } from 'vue'

// Explicit presentation editions are URL-owned, not portal-theme-owned.
export default function setup({ router, app }: AppContext) {
  installFocusModality(document)
  const { isDark } = useDarkMode()
  let edition = new URL(location.href).searchParams.get('theme')
  const isEdition = (value: unknown): value is 'light' | 'dark' =>
    value === 'light' || value === 'dark'
  if (isEdition(edition)) isDark.value = edition === 'dark'
  let applyingRoute = false
  const stop = watch(
    isDark,
    (dark) => {
      const theme = dark ? 'dark' : 'light'
      document.documentElement.dataset.theme = theme
      if (isEdition(edition)) {
        edition = theme
        const route = router.currentRoute.value
        if (!applyingRoute && route.name && route.query.theme !== theme)
          void router.replace({ query: { ...route.query, theme } })
      }
    },
    { immediate: true, flush: 'sync' },
  )

  const removeGuard = router.beforeEach((to) => {
    if (isEdition(to.query.theme)) {
      edition = to.query.theme
      applyingRoute = true
      isDark.value = edition === 'dark'
      applyingRoute = false
    } else if (isEdition(edition)) {
      return { ...to, query: { ...to.query, theme: edition } }
    }
  })
  app.onUnmount(() => {
    stop()
    removeGuard()
  })
}
