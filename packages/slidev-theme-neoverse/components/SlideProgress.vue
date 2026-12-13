<template>
  <div class="neoverse-progress" aria-hidden="true">
    <i :style="{ width: `${($page / $nav.total) * 100}%` }" />
  </div>
</template>

<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
const { $page, $nav } = useSlideContext()
</script>
