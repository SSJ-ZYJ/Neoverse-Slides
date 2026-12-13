<script setup lang="ts">
import { useNav, useSlideContext } from '@slidev/client'
import { computed } from 'vue'
import FieldFooter from './components/FieldFooter.vue'

const { $frontmatter, $page, $renderContext, $nav } = useSlideContext()
const { isPlaying, isPresenter, isPrintMode } = useNav()
const standalone = computed(
  () =>
    isPrintMode.value ||
    (!isPlaying.value && !isPresenter.value) ||
    ($renderContext.value !== 'slide' && $renderContext.value !== 'presenter'),
)
</script>

<template>
  <FieldFooter
    v-if="standalone && $frontmatter.footer !== false"
    :page="$page"
    :total="$nav.total"
    :footnote="$frontmatter.footnote"
  />
</template>
