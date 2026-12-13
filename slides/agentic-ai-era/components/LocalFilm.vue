<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { ref } from 'vue'

const props = defineProps<{ file: string; credit: string; title: string; url?: string }>()
defineEmits<{ ended: [] }>()

const { $renderContext } = useSlideContext()
// Serve local films from the deck root. An asset import or public/ would ship them.
const local = import.meta.env.DEV ? `${import.meta.env.BASE_URL}media/${props.file}` : null
const failed = ref(false)
</script>

<template>
  <SlidevVideo
    v-if="local && !failed && ($renderContext === 'slide' || $renderContext === 'presenter')"
    :src="local"
    :aria-label="title"
    autoplay
    controls
    playsinline
    preload="metadata"
    @ended="$emit('ended')"
    @error="failed = true"
  />
  <div v-else class="film-link neoverse-shared-content">
    <span>{{ credit }}</span>
    <strong>{{ title }}</strong>
    <a v-if="url" :href="url" target="_blank" rel="noopener" @click.stop>{{ url }} ↗</a>
  </div>
</template>

<style scoped>
.film-link {
  display: grid;
  place-items: center;
  align-content: center;
  gap: 20px;
  height: 100%;
  color: var(--ink);
  font: 18px/1.5 var(--mono);
  background: radial-gradient(ellipse 55% 28% at 50% 105%, #8a452a, transparent);
}
span {
  color: var(--copy);
  letter-spacing: 0.16em;
}
strong {
  font: italic 500 68px/1.3 var(--display);
}
a {
  color: var(--chapter-tone);
  text-decoration: underline;
  text-underline-offset: 6px;
}
</style>
