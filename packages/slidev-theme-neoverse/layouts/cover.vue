<template>
  <div class="slidev-layout neoverse-cover">
    <div v-if="$slots.visual" class="neoverse-cover-visual">
      <slot name="visual" />
    </div>
    <div class="neoverse-cover-body">
      <p v-if="eyebrow" class="neoverse-eyebrow">{{ eyebrow }}</p>
      <slot />
    </div>
    <footer class="neoverse-cover-footer">
      <NeoverseMark />
      <span v-if="brand" class="neoverse-cover-brand">{{ brand }}</span>
      <p v-if="meta" class="neoverse-cover-meta">{{ meta }}</p>
    </footer>
    <SlideProgress />
  </div>
</template>

<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

defineProps<{ eyebrow?: string; meta?: string }>()

// The theme must not know the site name; the deck declares its own brand.
const { $slidev } = useSlideContext()
const brand = computed(() => {
  const value = $slidev.themeConfigs?.brand
  return typeof value === 'string' && value.trim() ? value.trim() : undefined
})
</script>
