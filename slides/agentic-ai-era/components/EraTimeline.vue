<script setup lang="ts">
import { useNav } from '@slidev/client'
import { disableTransition, showOverview } from '@slidev/client/state/storage.ts'
import { computed, ref } from 'vue'

type Milestone = {
  year: number
  model: [string, string]
  agent: [string, string]
}
const props = defineProps<{ items: Milestone[]; step: number }>()
const lanes = { model: '模型与交互', agent: '智能体实践' }
const nav = useNav()
const summary = computed(() =>
  nav.isPrintMode.value
    ? !nav.isPrintWithClicks.value
    : showOverview.value || (!nav.isPlaying.value && !nav.isPresenter.value),
)

const visible = 3
const last = computed(() => props.items.length - visible)
const preview = ref<number>()
const position = computed(() => preview.value ?? props.step)
const clamp = (value: number) => Math.max(0, Math.min(last.value, value))
let drag: { id: number; x: number; pitch: number; origin: number } | undefined

function start(event: PointerEvent) {
  if (!event.isPrimary || event.button !== 0 || drag) return
  // Keep native text selection on labels and touch swipes across the whole strip.
  if (event.pointerType !== 'touch') {
    if (event.target instanceof HTMLSpanElement) return
    event.preventDefault()
  }
  const viewport = event.currentTarget as HTMLElement
  const frame = viewport.getBoundingClientRect()
  const pitch = frame.width / visible
  // Measure the moving strip, not the target step: a drag may interrupt a keyframe.
  const origin = (frame.left - viewport.firstElementChild!.getBoundingClientRect().left) / pitch
  viewport.setPointerCapture(event.pointerId)
  drag = { id: event.pointerId, x: event.clientX, pitch, origin }
  preview.value = origin
}

function move(event: PointerEvent) {
  if (drag?.id !== event.pointerId) return
  preview.value = clamp(drag.origin + (drag.x - event.clientX) / drag.pitch)
}

function cancel() {
  drag = undefined
  preview.value = undefined
}

function finish(event: PointerEvent) {
  if (drag?.id !== event.pointerId) return
  const distance = (drag.x - event.clientX) / drag.pitch
  const nearest = Math.round(drag.origin + distance)
  const shortSwipe = nearest === Math.round(drag.origin) && Math.abs(distance) > 0.18
  cancel()
  select(clamp(shortSwipe ? nearest + Math.sign(distance) : nearest))
}

function select(step: number) {
  if (step !== props.step) void nav.go(nav.currentSlideNo.value, step)
}
</script>

<template>
  <div v-if="summary" class="era-summary neoverse-shared-content">
    <div class="summary-row">
      <span>年份</span>
      <span v-for="(label, lane) in lanes" :key="lane" :class="lane">{{ label }}</span>
    </div>
    <div v-for="item in items" :key="item.year" class="summary-row">
      <time>{{ item.year }}</time>
      <p v-for="(_, lane) in lanes" :key="lane">
        <strong :class="lane">{{ item[lane][0] }}</strong> {{ item[lane][1] }}
      </p>
    </div>
  </div>
  <div v-else class="era-timeline neoverse-shared-content" @click.stop>
    <div class="legend">
      <span v-for="(label, lane) in lanes" :key="lane" :class="lane">{{ label }}</span>
    </div>
    <div
      class="panorama"
      :class="{ glide: preview === undefined && !disableTransition }"
      :style="{ '--offset': position, '--visible': visible }"
      role="region"
      aria-label="模型与智能体发展时间线，可左右拖动"
      @pointerdown.stop="start"
      @pointermove.stop="move"
      @pointerup.stop="finish"
      @pointercancel.stop="cancel"
      @lostpointercapture="cancel"
    >
      <div class="strip" aria-live="polite">
        <article
          v-for="(item, i) in items"
          :key="item.year"
          :aria-hidden="i < Math.floor(position) || i >= Math.ceil(position) + visible"
        >
          <time
            ><span>{{ item.year }}</span></time
          >
          <div v-for="(label, lane) in lanes" :key="lane" :class="lane" :aria-label="label">
            <h3>
              <span>{{ item[lane][0] }}</span>
            </h3>
            <p>
              <span>{{ item[lane][1] }}</span>
            </p>
          </div>
        </article>
      </div>
    </div>
    <button
      v-for="direction in [-1, 1]"
      :key="direction"
      :class="direction < 0 ? 'previous' : 'next'"
      :aria-label="direction < 0 ? '向前看一年' : '向后看一年'"
      :disabled="direction < 0 ? step === 0 : step === last"
      type="button"
      @pointerdown.stop.prevent
      @click="select(step + direction)"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m9 5 7 7-7 7" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.era-timeline,
.era-summary {
  font: 400 18px/1.55 var(--body);
  color: var(--ink);
}
.model {
  color: var(--chapter-tone);
}
.agent {
  color: #a7b7f2;
}
.era-timeline {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
}
.legend {
  position: absolute;
  top: 9px;
  right: 0;
  display: flex;
  gap: 22px;
  font-size: 16px;
}
.legend span::before {
  content: '';
  display: inline-block;
  margin-right: 8px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
  vertical-align: 0.13em;
}
.panorama {
  grid-area: 1 / 1;
  overflow: clip;
  mask-image: linear-gradient(to right, transparent, black 4%, black 96%, transparent);
  touch-action: none;
  cursor: grab;
}
.panorama:active {
  cursor: grabbing;
}
.strip span {
  cursor: text;
}
.strip {
  display: flex;
  transform: translateX(calc(-100% * var(--offset) / var(--visible)));
}
@media (prefers-reduced-motion: no-preference) {
  .glide .strip {
    transition: transform 560ms var(--neoverse-motion-easing-symmetric);
  }
}
article {
  flex: 0 0 calc(100% / var(--visible));
  min-width: 0;
  display: grid;
  grid-template-rows: 1fr 82px 1fr;
  align-items: center;
  text-align: center;
}
article > div {
  max-width: 15em;
  padding: 0 16px;
  box-sizing: content-box;
  justify-self: center;
}
.strip .model {
  grid-row: 1;
}
.strip .agent {
  grid-row: 3;
}
h3 {
  margin: 0 0 9px;
  font: 550 23px/1.35 var(--display);
}
p {
  margin: 0;
  color: var(--copy);
  text-wrap: balance;
}
.strip p {
  white-space: pre-line;
}
.strip time {
  grid-row: 2;
  display: flex;
  align-items: center;
  gap: 17px;
  font: 500 32px/1 var(--display);
  font-variant-numeric: tabular-nums;
}
.strip time::before,
.strip time::after {
  content: '';
  flex: 1;
  height: 1px;
  background: color-mix(in srgb, var(--copy) 42%, transparent);
}
button {
  grid-area: 1 / 1;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 32px;
  height: 44px;
  color: var(--copy);
  cursor: pointer;
}
button:disabled {
  visibility: hidden;
}
button:hover,
button:focus-visible {
  color: var(--chapter-tone);
}
.previous {
  justify-self: start;
  rotate: 180deg;
}
.next {
  justify-self: end;
}
button svg {
  width: 23px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.summary-row {
  display: grid;
  grid-template-columns: 60px 1fr 1fr;
  gap: 18px;
  align-items: baseline;
  padding: 3px 0;
  font: 400 17px/1.35 var(--body);
}
.summary-row + .summary-row {
  border-top: 1px solid var(--rule);
}
.summary-row time {
  font-family: 'Agentic Noto Sans', sans-serif;
}
</style>
