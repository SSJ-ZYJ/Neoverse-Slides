<script setup lang="ts">
import { useId } from 'vue'

const id = useId()
const cool = `${id}-capability`
const warm = `${id}-responsibility`
const coolArrow = `url(#${cool}-arrow)`
const warmArrow = `url(#${warm}-arrow)`
const staircase = 'M24 274V210H198V148H374V98H547V42H729'
const trend =
  'M24 259C54 256 82 253 111 250S169 243 198 240 259 232 286 228 345 217 374 212 433 200 460 192 519 175 547 165 609 141 638 128 699 99 729 78'
const responsibility =
  'M24 274C84 272 156 269 198 265q0-11 15-13l146-12q15-1 15-7t15-9l143-19q15-2 15-10t15-12l167-27'
const stages = [
  { label: '执行', x: 111, top: 210, base: 250 },
  { label: '智能', x: 286, top: 148, base: 228 },
  { label: '品味', x: 460, top: 98, base: 192 },
  { label: '设计', x: 638, top: 42, base: 128 },
]
const crossings = [
  { x: 198, top: 244 },
  { x: 374, top: 216 },
  { x: 547, top: 169 },
]
const rows = [
  { label: '责任', y: 314 },
  { label: '正当性', y: 351 },
  { label: '问责', y: 388 },
]
</script>

<template>
  <figure class="human-responsibility neoverse-shared-content">
    <svg
      viewBox="0 0 900 410"
      role="img"
      aria-label="概念示意：蓝色阶梯依次是执行、智能、品味、设计；箭头将上升的虚线与各级阶梯相连。橙色的责任、正当性和问责三条线贯穿各阶段，汇向『人还负责什么？』。"
    >
      <defs>
        <template v-for="tone in ['capability', 'responsibility']" :key="tone">
          <linearGradient :id="`${id}-${tone}`" :class="tone" x2="0%" y2="100%">
            <stop offset="0%" stop-opacity="0.2" />
            <stop offset="100%" stop-opacity="0.035" />
          </linearGradient>
          <marker
            :id="`${id}-${tone}-arrow`"
            :class="tone"
            viewBox="0 0 10 10"
            markerWidth="10"
            markerHeight="10"
            markerUnits="userSpaceOnUse"
            refX="9"
            refY="5"
            orient="auto"
          >
            <path d="M0 0l10 5-10 5Z" />
          </marker>
        </template>
      </defs>

      <path :d="`${staircase}V282H24Z`" :fill="`url(#${cool})`" />
      <path :d="`${responsibility}V282H24Z`" :fill="`url(#${warm})`" />
      <path class="line capability" :d="staircase" />
      <path class="line capability dashed" :d="trend" :marker-end="coolArrow" />
      <g v-for="stage in stages" :key="stage.label">
        <path
          class="line capability"
          :d="`M${stage.x} ${stage.base}V${stage.top + 10}`"
          :marker-end="coolArrow"
        />
        <text class="stage" :x="stage.x" :y="stage.top - 14" text-anchor="middle">
          {{ stage.label }}
        </text>
      </g>

      <path class="line responsibility" :d="responsibility" />
      <path
        v-for="point in crossings"
        :key="point.x"
        class="line responsibility dashed"
        :d="`M${point.x} 388V${point.top}`"
        :marker-end="warmArrow"
      />
      <g v-for="row in rows" :key="row.label">
        <text class="responsibility-label" x="74" :y="row.y" text-anchor="end">
          {{ row.label }}
        </text>
        <path class="line responsibility" :d="`M92 ${row.y}H685`" :marker-end="warmArrow" />
        <circle class="responsibility" cx="92" :cy="row.y" r="4.5" />
        <circle
          v-for="point in crossings"
          :key="point.x"
          class="responsibility"
          :cx="point.x"
          :cy="row.y"
          r="3.6"
        />
      </g>
      <path class="line responsibility join" d="M687 296V405" />
      <path class="line responsibility" d="M687 351H710" :marker-end="warmArrow" />
      <text class="question" x="723" y="351">人还负责什么？</text>
    </svg>
    <figcaption>
      谁需要它？错了怎么发现？交付后谁负责？<sup class="field-note-ref">*</sup>
    </figcaption>
  </figure>
</template>

<style scoped>
.human-responsibility {
  --capability: #94caff;
  --responsibility: #ffc18d;
  width: min(100%, 806px);
  margin: 12px auto 0;
}
svg {
  display: block;
  width: 100%;
}
.capability {
  color: var(--capability);
}
.responsibility {
  color: var(--responsibility);
}
stop {
  stop-color: currentColor;
}
marker path,
circle {
  fill: currentColor;
}
.line {
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.dashed {
  stroke-width: 1.7;
  stroke-dasharray: 5 4;
}
.join {
  stroke-width: 3.5;
}
.stage,
.question,
.responsibility-label {
  font: 570 23px / 1 var(--display);
}
.stage {
  fill: var(--ink);
}
.responsibility-label,
.question {
  fill: var(--responsibility);
  dominant-baseline: central;
}
.responsibility-label {
  font-size: 20px;
}
figcaption {
  margin-top: 10px;
  color: var(--copy);
  font: 400 15px / 1.35 var(--body);
  text-align: center;
}
</style>
