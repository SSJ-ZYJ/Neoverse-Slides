<template>
  <div class="slidev-layout neoverse-section">
    <div v-if="number" class="neoverse-section-ghost" aria-hidden="true">{{ number }}</div>
    <div class="neoverse-section-body">
      <p v-if="eyebrow" class="neoverse-eyebrow">{{ eyebrow }}</p>
      <slot />
      <div class="neoverse-section-bar" aria-hidden="true" />
    </div>
    <SlideFolio />
    <SlideProgress />
  </div>
</template>

<script setup lang="ts">
defineProps<{ eyebrow?: string; number?: string }>()
</script>
