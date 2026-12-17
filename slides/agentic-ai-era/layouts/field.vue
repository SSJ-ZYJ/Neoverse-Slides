<script setup lang="ts">
import { useNav } from '@slidev/client'
import { disableTransition, showOverview } from '@slidev/client/state/storage.ts'
import { computed } from 'vue'
import ascent from '../assets/chapter-ascent.webp'
import clock from '../assets/chapter-clock.webp'
import inspection from '../assets/chapter-inspection.webp'
import exhibitMap from '../assets/chapter-map.webp'
import summit from '../assets/chapter-summit.webp'
import tide from '../assets/chapter-tide.webp'
import partOne from '../assets/part-one.webp'
import partTwo from '../assets/part-two.webp'

const { isPlaying, isPresenter, isPrintMode } = useNav()
const animateSteps = computed(
  () =>
    !disableTransition.value &&
    !showOverview.value &&
    !isPrintMode.value &&
    (isPlaying.value || isPresenter.value),
)
const props = defineProps<{
  chapter?: number
  part?: 1 | 2
  eyebrow?: string
  scene?: string
  plate?: string
}>()
const chapters = [
  { title: '正在发生的变化', art: tide },
  {
    title: '模型怎样回答',
    art: exhibitMap,
    alt: '「失物招领地图」的展位是 A-17，展位号中的横杠被高亮。',
  },
  { title: '从对话到行动', art: clock },
  { title: '开发工具', art: ascent },
  {
    title: '软件质量',
    art: inspection,
    alt: '两份社团巡礼周目录都用黑框遮住联系信息，放大镜下仍能读出其中一份的示例姓名和手机号。',
  },
  { title: '学习与实践', art: summit },
]
const partArt = { 1: partOne, 2: partTwo }
const section = computed(() => (props.chapter ? chapters[props.chapter - 1] : undefined))
const dividerArt = computed(() => (props.part ? partArt[props.part] : section.value?.art))
const chapterNumber = computed(() => String(props.chapter).padStart(2, '0'))
</script>

<template>
  <article
    class="slidev-layout field-sheet"
    :class="{ 'field-steps': animateSteps }"
    :data-scene="scene"
    :data-plate="plate"
    :data-part="part"
    :data-chapter="chapter"
  >
    <template v-if="scene !== 'movie'">
      <div
        v-if="plate === 'chapter' && dividerArt"
        class="chapter-art"
        :style="{ '--chapter-art-name': part ? 'none' : `field-art-${chapter}` }"
      >
        <img :src="dividerArt" :alt="part ? `第 ${part} 部分` : (section?.alt ?? '')" />
      </div>
      <template v-else-if="section">
        <header class="field-mast">
          <strong
            ><span class="mast-ordinal">{{ chapterNumber }}</span
            >{{ section.title }}</strong
          >
          <span v-if="eyebrow !== section.title">{{ eyebrow }}</span>
        </header>
        <span class="chapter-track" aria-hidden="true" data-slidev-check-ignore>
          <i v-for="n in chapters.length" :key="n" :class="{ passed: n <= chapter }" />
        </span>
      </template>
    </template>
    <div v-if="plate === 'chapter'" class="chapter-intro">
      <span v-if="chapter" class="chapter-number">{{ chapterNumber }}</span>
      <slot />
    </div>
    <div v-else class="field-body" :class="{ 'field-split': $slots.aside }">
      <header v-if="$slots.title" class="field-heading"><slot name="title" /></header>
      <section class="field-copy"><slot /></section>
      <aside v-if="$slots.aside" class="field-aside"><slot name="aside" /></aside>
    </div>
  </article>
</template>

<style>
@media screen and (prefers-reduced-motion: no-preference) {
  .field-steps[data-plate='track'] li::after {
    content: '';
    position: absolute;
    inset: -1px 0 auto;
    height: 2px;
    background: var(--chapter-tone);
    transform-origin: left;
    scale: 0 1;
    transition: scale 460ms ease-out;
  }
  .field-steps[data-plate='track'] li:not(.slidev-vclick-hidden)::after {
    scale: 1 1;
  }
  .field-steps[data-plate='route'] .field-copy li.slidev-vclick-hidden {
    translate: -24px 0;
  }
  .field-steps[data-plate='route'] li.slidev-vclick-target:not(.slidev-vclick-hidden)::before {
    animation: field-count 450ms ease-out;
  }
  .field-steps .field-copy tr.slidev-vclick-target:not(.slidev-vclick-hidden) td {
    animation: field-scan 680ms ease-out backwards;
  }
  .field-steps .field-copy tr.slidev-vclick-target td:nth-child(2) {
    animation-delay: 90ms;
  }
  .field-steps .field-copy tr.slidev-vclick-target td:nth-child(3) {
    animation-delay: 180ms;
  }
}
@keyframes field-count {
  from {
    opacity: 0;
    translate: 0 -12px;
  }
}
@keyframes field-scan {
  from {
    opacity: 0;
  }
  40% {
    background: var(--tint);
  }
}
</style>
