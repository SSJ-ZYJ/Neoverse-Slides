<template>
  <div class="slidev-layout neoverse-default">
    <p v-if="eyebrow" class="neoverse-eyebrow">{{ eyebrow }}</p>
    <slot />
    <SlideChrome />
  </div>
</template>

<script setup lang="ts">
defineProps<{ eyebrow?: string }>()
</script>
