import {
  pageTransitionMorphAttribute,
  prefersReducedMotion,
  startViewTransition,
  stopViewTransition,
} from '@neoverse-ui/motion'
import { configs } from '@slidev/client'
import type { SlidevContextNavFull } from '@slidev/client/composables/useNav.ts'
import { disableTransition, showOverview } from '@slidev/client/state/storage.ts'

// Treat a component as one visual unit, including its controls and shadow DOM.
// Never pair unrelated columns or descend into the internals of a UI component.
const parts = '.field-heading > h1, :is(.chapter-intro, .field-copy, .field-aside) > *'

export function installFieldMotion(nav: SlidevContextNavFull) {
  const { router } = nav
  let marked: NodeListOf<HTMLElement> | undefined
  let generation = 0
  let finishPending: (() => void) | undefined

  function clearParts() {
    if (!marked) return
    for (const part of marked) part.removeAttribute(pageTransitionMorphAttribute)
    marked = undefined
  }

  function markParts(target: HTMLElement) {
    // Slidev keeps visited slides mounted. Rebuild keys for the active page only.
    clearParts()
    const sheet = target.querySelector<HTMLElement>(
      '.slidev-page-active .field-sheet:not([data-scene="movie"])',
    )
    // The assembly has its own choreography: a headcount must not morph into a timetable.
    if (!sheet || sheet.dataset.plate === 'meeting' || sheet.dataset.part) return

    marked = sheet.querySelectorAll<HTMLElement>(parts)
    const headingKey = sheet.dataset.scene === 'agent-equation' ? 'field-equation' : 'field-heading'
    const counts = new Map<string, number>()
    for (const part of marked) {
      if (part.localName === 'h1') {
        part.setAttribute(pageTransitionMorphAttribute, headingKey)
        continue
      }
      const column = part.parentElement?.classList.contains('field-aside') ? 'aside' : 'main'
      const kind = part.classList.contains('field-photos')
        ? 'photos'
        : part.classList[0] || part.localName
      const key = `field-block-${column}-${kind}`
      const index = counts.get(key) ?? 0
      counts.set(key, index + 1)
      part.setAttribute(pageTransitionMorphAttribute, `${key}-${index}`)
    }
  }

  const removeGuard = router.beforeResolve(async (to, from) => {
    const ticket = ++generation
    finishPending?.()
    if (
      from.name !== to.name ||
      (to.name !== 'play' && to.name !== 'presenter') ||
      from.params.no === to.params.no ||
      nav.isPrintMode.value ||
      'print' in to.query ||
      disableTransition.value ||
      showOverview.value ||
      document.hidden ||
      prefersReducedMotion()
    )
      return

    const previous = nav.currentSlideRoute.value
    const next = nav.slides.value.find(
      (s) => String(s.no) === to.params.no || s.meta.slide.frontmatter.routeAlias === to.params.no,
    )
    if (!next || next.no === previous.no) return

    // Slidev attaches an edge's transition to its lower-numbered page.
    const forward = next.no > previous.no
    const transition = (forward ? previous : next).meta.transition ?? configs.transition
    if ((typeof transition === 'object' ? transition?.name : transition) !== 'field-morph') return

    const { plate: fromPlate, scene: fromScene } = previous.meta.slide.frontmatter
    const { plate: toPlate, scene: toScene } = next.meta.slide.frontmatter
    const movie = fromScene === 'movie' || toScene === 'movie'
    // Part titles stay in the page snapshot. A separate full-bleed art snapshot
    // would cover them until the native transition releases its layers.
    const chapterZoom =
      (fromPlate === 'chapter' && !previous.meta.slide.frontmatter.part) ||
      (toPlate === 'chapter' && !next.meta.slide.frontmatter.part)
    // Capture inside Slidev's scale transform for chapter clipping and movies.
    // Animating the outer container makes Chromium resize native video controls
    // mid-frame. Other pages use display resolution to keep fine rules sharp.
    const target = document.querySelector<HTMLElement>(
      chapterZoom || movie ? '#slide-content > #slideshow' : '#slide-container',
    )
    if (!target) return
    await next.load()
    if (ticket !== generation) return
    markParts(target)

    // Permit navigation only after capture. Conversely, do not let the engine
    // snapshot the new frame until Vue Router has actually committed the route.
    const captured = Promise.withResolvers<void>()
    const committed = Promise.withResolvers<void>()
    const removeAfter = router.afterEach((destination) => {
      if (destination === to) finish()
    })
    function finish() {
      removeAfter()
      if (finishPending === finish) finishPending = undefined
      committed.resolve()
      captured.resolve()
    }
    finishPending = finish
    void startViewTransition(
      async () => {
        captured.resolve()
        await committed.promise
        // Async slide wrappers can mount several microtasks after afterEach.
        // rAF is not safe while a native view transition suppresses painting.
        const frame = Promise.withResolvers<void>()
        setTimeout(frame.resolve, 0)
        await frame.promise
        if (ticket === generation) markParts(target)
      },
      {
        variant: 'morph',
        direction: forward ? 'forward' : 'backward',
        scope: 'region',
        background: 'surface',
        resizeTarget: null,
        target,
      },
    )
      .catch((error) => console.warn('Field notebook transition skipped:', error))
      .finally(() => {
        if (ticket === generation) clearParts()
        finish()
      })
    return captured.promise
  })

  return () => {
    ++generation
    removeGuard()
    finishPending?.()
    stopViewTransition()
    clearParts()
  }
}
