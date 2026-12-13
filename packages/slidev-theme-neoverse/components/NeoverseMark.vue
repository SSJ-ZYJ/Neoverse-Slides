<template>
  <UiSurface as="span" surface="glass-subtle" class="neoverse-mark" aria-label="Neoverse"
    >N</UiSurface
  >
</template>

<script setup lang="ts">
import { UiSurface } from '@neoverse-ui/vue'
</script>

<style scoped>
.neoverse-mark {
  display: inline-grid;
  width: var(--neoverse-space-9);
  height: var(--neoverse-space-9);
  place-items: center;
  border-radius: var(--neoverse-radius-control);
  color: var(--neoverse-color-text-primary);
  font-weight: var(--neoverse-font-weight-bold);
}
</style>
