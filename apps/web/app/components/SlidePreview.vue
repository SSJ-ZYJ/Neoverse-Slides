<script setup lang="ts">
import { UiAction, UiNotice, UiSpinner, UiSurface } from '@neoverse-ui/vue'
import type { PublishedSlide } from '~/composables/useSlides'
import { portalCopy } from '~/utils/portal'

defineProps<{ slide: PublishedSlide }>()

const copy = portalCopy.detail
const frame = useTemplateRef<HTMLIFrameElement>('frame')
const frameKey = ref(0)
const transitionPending = usePortalTransitionPending()
const frameRequested = ref(!transitionPending.value)
const loading = ref(true)
const failed = ref(false)
const fullscreenFailed = ref(false)
let readyProbe: ReturnType<typeof setInterval> | undefined

function clearReadyProbe() {
  if (readyProbe) clearInterval(readyProbe)
  readyProbe = undefined
}

// Slidev posts no ready message, so the frame document is polled for the first
// rendered layout. 60 attempts at 250ms caps the wait at 15 seconds.
const READY_PROBE_INTERVAL_MS = 250
const READY_PROBE_MAX_ATTEMPTS = 60

function hasRenderedPreview() {
  try {
    return Boolean(frame.value?.contentDocument?.querySelector('.slidev-layout'))
  } catch {
    return false
  }
}

function probeReadyFrame() {
  clearReadyProbe()
  if (hasRenderedPreview()) {
    loading.value = false
    return
  }
  let attempts = 0
  readyProbe = setInterval(() => {
    if (hasRenderedPreview()) {
      loading.value = false
      clearReadyProbe()
    } else if (++attempts >= READY_PROBE_MAX_ATTEMPTS) {
      handlePreviewError()
    }
  }, READY_PROBE_INTERVAL_MS)
}

onMounted(() => {
  if (frameRequested.value) probeReadyFrame()
})
onBeforeUnmount(clearReadyProbe)

// Snapshot the cover, not a booting Slidev app. Direct visits still render
// their iframe immediately, and the outgoing preview stays mounted.
watch(
  transitionPending,
  (pending) => {
    if (!pending && !frameRequested.value) frameRequested.value = true
  },
  { flush: 'post' },
)

function reloadPreview() {
  loading.value = true
  failed.value = false
  fullscreenFailed.value = false
  frameKey.value += 1
  nextTick(probeReadyFrame)
}

function handlePreviewError() {
  loading.value = false
  failed.value = true
  clearReadyProbe()
}

async function enterFullscreen() {
  const element = frame.value
  if (!element) return
  fullscreenFailed.value = false
  try {
    await element.requestFullscreen()
    element.focus()
  } catch {
    fullscreenFailed.value = true
  }
}
</script>

<template>
  <UiSurface
    as="section"
    surface="glass-immersive"
    class="slide-preview"
    :aria-label="copy.preview"
    content-overflow="visible"
  >
    <div class="detail-actions">
      <UiAction
        as="a"
        :href="slide.presentationPath"
        target="_blank"
        rel="noopener noreferrer"
        variant="primary"
        :title="copy.newTab"
        class="detail-present"
      >
        {{ copy.present }} <span aria-hidden="true">↗</span>
      </UiAction>
      <UiAction
        as="a"
        :href="`${slide.presentationPath}export/`"
        target="_blank"
        rel="noopener noreferrer"
        variant="secondary"
        :title="copy.newTab"
      >
        {{ copy.export }} <span aria-hidden="true">↗</span>
      </UiAction>
      <UiAction
        as="button"
        variant="secondary"
        :disabled="loading || failed"
        @click="enterFullscreen"
        >{{ copy.fullscreen }}</UiAction
      >
      <UiAction as="button" variant="secondary" @click="reloadPreview">{{ copy.reload }}</UiAction>
    </div>
    <UiNotice v-if="failed || fullscreenFailed" variant="warning" role="status">
      {{ failed ? copy.loadError : copy.fullscreenError }}
    </UiNotice>
    <SlideCover :slide="slide" class="slide-preview-stage">
      <iframe
        v-if="frameRequested"
        :key="frameKey"
        ref="frame"
        class="slide-preview-frame"
        :src="slide.presentationPath"
        :title="slide.title"
        :aria-busy="loading"
        allow="fullscreen"
        allowfullscreen
        @load="probeReadyFrame"
        @error="handlePreviewError"
      />
      <div v-if="loading" class="slide-preview-state" role="status" :aria-label="copy.loading">
        <img v-if="slide.coverPath" :src="slide.coverPath" class="slide-media-image" alt="" />
        <UiSpinner v-else aria-hidden="true" />
      </div>
    </SlideCover>
  </UiSurface>
</template>
