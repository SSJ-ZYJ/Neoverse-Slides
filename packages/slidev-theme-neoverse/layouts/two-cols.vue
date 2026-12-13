<template>
  <div class="slidev-layout neoverse-two-cols">
    <p v-if="eyebrow" class="neoverse-eyebrow">{{ eyebrow }}</p>
    <header v-if="$slots.title"><slot name="title" /></header>
    <div class="neoverse-columns">
      <div class="neoverse-col"><slot /></div>
      <div class="neoverse-col"><slot name="right" /></div>
    </div>
    <SlideChrome />
  </div>
</template>

<script setup lang="ts">
defineProps<{ eyebrow?: string }>()
</script>
