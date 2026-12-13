<template>
  <div class="neoverse-folio-only" aria-hidden="true">
    <span class="neoverse-chrome-folio"
      ><b>{{ String($page).padStart(2, '0') }}</b
      ><span>/ {{ String($nav.total).padStart(2, '0') }}</span></span
    >
  </div>
</template>

<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
const { $page, $nav } = useSlideContext()
</script>
