<script setup lang="ts">
import { useNav } from '@slidev/client'
import { computed, watch } from 'vue'
import CppStandardsOverlay from './components/CppStandardsOverlay.vue'
import FieldFooter from './components/FieldFooter.vue'
import { installFieldMotion } from './setup/fieldMotion'
import './field-motion.css'

const nav = useNav()
const {
  clicks,
  clicksTotal,
  currentFrontmatter,
  currentSlideNo,
  isPlaying,
  isPresenter,
  isPrintMode,
} = nav
const live = computed(() => !isPrintMode.value && (isPlaying.value || isPresenter.value))
watch(
  live,
  (enabled, _, onCleanup) => {
    if (enabled) onCleanup(installFieldMotion(nav))
  },
  { immediate: true },
)
</script>

<template>
  <FieldFooter
    v-if="live && currentFrontmatter.footer !== false"
    live
    :page="currentSlideNo"
    :total="nav.total.value"
    :footnote="currentFrontmatter.footnote"
  />
  <Transition v-if="live && currentFrontmatter.stamp" name="field-stamp">
    <div v-if="clicks > 0" class="field-stamp">
      <span>{{ currentFrontmatter.stamp }}</span>
    </div>
  </Transition>
  <Transition v-if="live && currentFrontmatter.cppStandards" name="field-standards">
    <CppStandardsOverlay v-if="clicks >= clicksTotal" />
  </Transition>
</template>
