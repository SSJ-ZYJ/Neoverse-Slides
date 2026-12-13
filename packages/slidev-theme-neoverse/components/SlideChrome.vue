<template>
  <footer class="neoverse-chrome" aria-hidden="true">
    <span class="neoverse-chrome-title">{{ $slidev.configs.title }}</span>
    <span class="neoverse-chrome-rule" />
    <span class="neoverse-chrome-folio"
      ><b>{{ String($page).padStart(2, '0') }}</b
      ><span>/ {{ String($nav.total).padStart(2, '0') }}</span></span
    >
  </footer>
  <SlideProgress />
</template>

<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
const { $page, $nav, $slidev } = useSlideContext()
</script>
