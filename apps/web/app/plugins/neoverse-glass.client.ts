import { createGlassRenderer } from '@neoverse-ui/glass-runtime'

export default defineNuxtPlugin((nuxtApp) => {
  const renderer = createGlassRenderer()
  let activeTransition: ViewTransition | undefined
  renderer.mount()

  nuxtApp.hook('app:mounted', () => renderer.refresh())
  nuxtApp.hook('page:finish', () => {
    if (!activeTransition) renderer.refresh()
  })
  nuxtApp.hook('page:view-transition:start', (transition) => {
    const page = document.querySelector('.page-stage')
    if (!page) return

    // The browser moves snapshots; the live WebGL edges need only one settled repaint.
    activeTransition = transition
    renderer.suspend({ exclude: page })
    const resume = () => {
      if (activeTransition !== transition) return
      activeTransition = undefined
      renderer.resume()
    }
    void transition.finished.then(resume, resume)
  })
})
