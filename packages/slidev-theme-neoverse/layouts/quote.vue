<template>
  <div class="slidev-layout neoverse-quote">
    <div class="neoverse-quote-surface">
      <slot />
      <footer v-if="author">{{ author }}</footer>
    </div>
    <SlideFolio />
    <SlideProgress />
  </div>
</template>

<script setup lang="ts">
defineProps<{ author?: string }>()
</script>
