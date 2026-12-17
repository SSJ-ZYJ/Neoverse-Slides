<script setup lang="ts">
import { UiCarousel, UiImagePreview } from '@neoverse-ui/vue'
import { computed, ref } from 'vue'

const props = defineProps<{
  photos: readonly (readonly [file: string, label: string, original?: string])[]
  film?: boolean
  noted?: boolean
  overview?: string
}>()
const mediaSrc = (file: string) => `${import.meta.env.BASE_URL}media/${encodeURIComponent(file)}`
const items = computed(() =>
  props.photos.map(([file, label, original]) => {
    const src = mediaSrc(file)
    return { id: file, label, alt: label, src, original: original ? mediaSrc(original) : src }
  }),
)
const selected = ref<number>()
</script>

<template>
  <div class="neoverse-shared-content field-photos" @click.stop>
    <UiCarousel
      v-if="film"
      data-slidev-check-ignore
      :items="items"
      aria-label="修 Bug 对话档案"
      previous-label="上一张图"
      next-label="下一张图"
      :show-indicators="false"
      :autoplay="false"
    >
      <template #slide="{ item, index }">
        <figure class="film-image">
          <button type="button" :aria-label="`放大：${item.label}`" @click="selected = index">
            <img :src="item.src" :alt="item.alt" />
          </button>
          <figcaption @pointerdown.stop>
            {{ index + 1 }} / {{ items.length }}　{{ item.label
            }}<sup v-if="noted" class="field-note-ref">*</sup>
          </figcaption>
        </figure>
      </template>
    </UiCarousel>
    <div v-else class="photo-row">
      <figure v-for="(item, i) in items" :key="item.id">
        <button type="button" :aria-label="`放大：${item.label}`" @click="selected = i">
          <img :src="item.src" :alt="item.alt" />
        </button>
        <figcaption>{{ item.label }}<sup v-if="noted" class="field-note-ref">*</sup></figcaption>
      </figure>
    </div>
    <a
      v-if="overview"
      :href="mediaSrc(overview)"
      class="photo-overview"
      target="_blank"
      rel="noopener noreferrer"
      >查看合图</a
    >
    <UiImagePreview
      v-if="selected !== undefined"
      class="photo-preview"
      default-open
      :src="items[selected].original"
      :alt="items[selected].alt"
      close-label="关闭预览"
      zoom-in-label="放大"
      zoom-out-label="缩小"
      reset-label="还原"
      @update:open="!$event && (selected = undefined)"
      @wheel.stop
      @pointerdown.stop
      @keydown.stop
    />
  </div>
</template>

<style>
/* Fit the original to the grid, but clip zoomed pixels only at the dialog edge. */
:where(.photo-preview img) {
  min-inline-size: 0;
  min-block-size: 0;
}
:where(.photo-preview [role='application']) {
  overflow: visible;
  z-index: -1;
}
</style>

<style scoped>
.photo-row {
  display: flex;
  gap: 22px;
  align-items: start;
}
figure {
  margin: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 15px;
  min-width: 0;
  flex: 1;
  width: 100%;
  color: var(--copy);
}
button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: var(--photo-height);
  padding: 0;
  cursor: zoom-in;
}
img {
  display: block;
  width: auto;
  height: auto;
  max-height: var(--photo-height);
  filter: drop-shadow(0 12px 17px #0005);
}
@media screen and (prefers-reduced-motion: no-preference) {
  button img {
    transition: transform 300ms var(--settle);
  }
  button:is(:hover, :focus-visible) img {
    transform: scale(1.022);
  }
}
.film-image {
  --photo-height: 222px;
  padding: var(--neoverse-space-4);
  gap: var(--neoverse-space-3);
  border-radius: var(--neoverse-carousel-radius);
}
figcaption {
  user-select: text;
  cursor: text;
  font: 400 14px/1.35 var(--body);
  color: var(--copy);
  text-align: center;
  text-wrap: balance;
}
.film-image figcaption {
  color: var(--neoverse-color-text-primary);
}
.photo-overview {
  display: block;
  width: fit-content;
  margin: 12px auto 0;
  color: var(--accent);
  font: 400 14px/1.35 var(--body);
}
button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
</style>
