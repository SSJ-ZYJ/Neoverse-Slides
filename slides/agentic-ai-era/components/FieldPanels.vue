<script setup lang="ts">
import { UiCard } from '@neoverse-ui/vue'
import { h } from 'vue'
import AiReply from './AiReply.vue'

const marks = {
  stack: 'M3 7 12 3l9 4-9 4z M3 12l9 4 9-4 M3 17l9 4 9-4',
  loop: 'M4 10a8 8 0 0 1 14-4l2 3m0-5v5h-5 M20 14a8 8 0 0 1-14 4l-2-3m0 5v-5h5',
  book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6 M7 8h6m-6 4h4',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 6v6l4 2',
  key: 'M14 10a6 6 0 1 0-5 5l2 2h3v3h6v-4z M8 8h.1',
  messages: 'M3 4h14v10H9l-5 4v-4H3z M9 18h6l5 3v-3h1V9 M7 8h6m-6 3h3',
  stop: 'M8 2h8l6 6v8l-6 6H8l-6-6V8z M9 9h6v6H9z',
  code: 'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  file: 'M5 2h9l5 5v15H5z M14 2v6h5 M8 15l3 3 5-6',
  browser: 'M2 5h20v14H2z M2 9h20 M5 7h.1 M8 7h.1 M12 12l5 2-2 1-1 2z',
}

const PanelText = ({ text }: { text: string }) => {
  if (!text.includes('`')) return text
  return text
    .split(/`([^`]+)`/)
    .map((part, i) => (i % 2 ? h('code', { class: 'field-inline-code' }, part) : part))
}

defineProps<{
  items: { mark: keyof typeof marks; label: string; title: string; detail: string }[]
  replies?: boolean
}>()
</script>

<template>
  <div class="field-panels neoverse-shared-content">
    <UiCard v-for="(item, i) in items" :key="item.mark">
      <div class="panel-copy">
        <div class="legend">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path :d="marks[item.mark]" pathLength="1" />
          </svg>
          {{ item.label }}
        </div>
        <h3><PanelText :text="item.title" /></h3>
        <p v-click="i || '+0'">
          <AiReply v-if="replies"><PanelText :text="item.detail" /></AiReply>
          <PanelText v-else :text="item.detail" />
        </p>
      </div>
    </UiCard>
  </div>
</template>

<style scoped>
.field-panels {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  grid-template-rows: auto auto 1fr;
  column-gap: 18px;
  margin-block: 21px;
  --signal: var(--chapter-tone);
}
.field-panels > *,
.panel-copy {
  display: grid;
  grid-row: 1 / -1;
  grid-template-rows: subgrid;
}
.field-panels > :nth-child(2) {
  --signal: var(--neoverse-color-blue-300);
}
.field-panels > :nth-child(3) {
  --signal: var(--accent);
}
.panel-copy {
  position: relative;
  isolation: isolate;
  padding: 6px;
  color: var(--ink);
}
.panel-copy::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(
    ellipse 65% 55% at 18% 22%,
    color-mix(in srgb, var(--signal) 15%, transparent),
    transparent
  );
  filter: blur(15px);
}
.legend {
  display: flex;
  align-items: center;
  gap: 13px;
  color: var(--signal);
  font:
    500 16px/1.4 'Agentic Noto Sans',
    var(--body);
}
svg {
  width: 35px;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
  filter: drop-shadow(0 0 12px color-mix(in srgb, currentColor 36%, transparent));
}
h3 {
  margin: 22px 0 10px;
  font: 600 21px/1.4 var(--display);
}
p {
  margin: 0;
  color: var(--copy);
  font: 17px/1.6 var(--body);
}
p:has(.field-inline-code) {
  text-wrap: balance;
}
.panel-copy .ai-reply {
  height: 100%;
  align-content: center;
}
@media screen and (prefers-reduced-motion: no-preference) {
  .field-steps .panel-copy:has(.slidev-vclick-hidden)::before {
    opacity: 0;
  }
  .field-steps .panel-copy::before {
    transition: opacity 400ms;
  }
  .field-steps .panel-copy:has(.slidev-vclick-hidden) svg {
    opacity: 0.55;
  }
  .field-steps .panel-copy:has(.slidev-vclick-target:not(.slidev-vclick-hidden)) path {
    stroke-dasharray: 1;
    animation: ink 650ms ease-out backwards;
  }
}
@keyframes ink {
  from {
    stroke-dashoffset: 1;
  }
}
</style>
