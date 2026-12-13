<script setup lang="ts">
import type { PublishedSlide } from '~/composables/useSlides'
import { useActiveCover } from '~/composables/useActiveCover'

const props = defineProps<{ slide: PublishedSlide }>()
const { active } = useActiveCover()
const sharedCover = computed(() => (props.slide.coverPath ? props.slide.slug : undefined))
</script>

<template>
  <div
    class="slide-media"
    :data-shared-cover="sharedCover"
    :data-cover-active="sharedCover && active === sharedCover ? '' : undefined"
    :style="slide.aspectRatio ? { '--slide-aspect': slide.aspectRatio } : undefined"
  >
    <slot>
      <img
        v-if="slide.coverPath"
        class="slide-media-image"
        :src="slide.coverPath"
        loading="lazy"
        alt=""
        decoding="async"
      />
      <span v-else class="slide-media-fallback" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5">
          <rect x="4" y="6" width="24" height="17" rx="2" />
          <path d="M16 23v3m-5 0h10m-9-14h8m-8 4h5" />
        </svg>
      </span>
    </slot>
  </div>
</template>
