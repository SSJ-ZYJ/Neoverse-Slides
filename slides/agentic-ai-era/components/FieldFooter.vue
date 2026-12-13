<script setup lang="ts">
import { disableTransition } from '@slidev/client/state/storage.ts'
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  page: number
  total: number
  live?: boolean
  footnote?: string
}>()
const noteParts = computed(() => {
  const note = props.footnote ?? ''
  const parts: { text: string; href?: string }[] = []
  let offset = 0
  // Keep everything but inline links as plain text, including unsupported URL schemes.
  const links = /(?<![!\\])\[([^\]\n]+)\]\(((?:[^\s()]|\([^\s()]*\))+)\)/g
  for (const { 0: raw, 1: text, 2: href, index } of note.matchAll(links)) {
    const url = URL.parse(href, document.baseURI)
    if (!url || !['https:', 'http:', 'mailto:'].includes(url.protocol)) continue
    if (index > offset) parts.push({ text: note.slice(offset, index) })
    parts.push({ text, href })
    offset = index + raw.length
  }
  if (offset < note.length) parts.push({ text: note.slice(offset) })
  return parts
})
const number = computed(() => String(props.page).padStart(2, '0'))
const reverse = ref(false)
if (props.live) {
  watch(
    () => props.page,
    (next, previous) => {
      reverse.value = next < previous
    },
  )
}
</script>

<template>
  <footer
    class="field-projection-footer"
    :class="{ 'field-projection-live': live, 'field-folio-reverse': reverse }"
  >
    <span class="field-ca-mark" role="img" aria-label="XCA 计算机学社" />
    <small v-if="footnote" class="field-footnote">
      <sup class="field-note-ref">*</sup
      ><template v-for="(part, i) in noteParts" :key="i">
        <a
          v-if="part.href"
          :href="part.href"
          target="_blank"
          rel="noopener noreferrer"
          @click.stop
          >{{ part.text }}</a
        >
        <template v-else>{{ part.text }}</template>
      </template>
    </small>
    <span class="field-folio-window" :aria-label="`第 ${page} 页，共 ${total} 页`" role="img">
      <template v-if="live">
        <span
          v-for="(digit, index) in number"
          :key="index"
          class="field-folio-wheel"
          aria-hidden="true"
        >
          <Transition name="field-digit" :css="!disableTransition">
            <span :key="digit" class="field-folio-digit">{{ digit }}</span>
          </Transition>
        </span>
      </template>
      <span v-else aria-hidden="true">{{ number }}</span>
      <span class="field-folio-total" aria-hidden="true">/{{ total }}</span>
    </span>
  </footer>
</template>
