<template>
  <div class="slidev-layout neoverse-comparison">
    <p v-if="eyebrow" class="neoverse-eyebrow">{{ eyebrow }}</p>
    <header><slot name="title" /></header>
    <div class="neoverse-comparison-grid">
      <section><slot name="left" /></section>
      <section><slot name="right" /></section>
    </div>
    <SlideChrome />
  </div>
</template>

<script setup lang="ts">
defineProps<{ eyebrow?: string }>()
</script>
