<script setup lang="ts">
import { useId } from 'vue'

const id = useId()
const cool = `${id}-capability`
const warm = `${id}-responsibility`
const coolArrow = `url(#${cool}-arrow)`
const warmArrow = `url(#${warm}-arrow)`
const staircase = 'M3 228V176H132V132H261V88H390V44H519'
const trend = 'M3 221Q68 215 132 206T261 181T390 140T519 77'
const responsibility =
  'M3 238L121 232Q132 231 132 224T143 216L250 207Q261 206 261 199T272 190L379 177Q390 175 390 168T401 158L519 136'
const stages = [
  { label: '执行', x: 68, top: 176, base: 214 },
  { label: '智能', x: 197, top: 132, base: 195 },
  { label: '品味', x: 326, top: 88, base: 163 },
  { label: '设计', x: 455, top: 44, base: 113 },
]
const crossings = [
  { x: 132, top: 210 },
  { x: 261, top: 185 },
  { x: 390, top: 144 },
]
const rows = [
  { label: '责任', y: 262 },
  { label: '正当性', y: 294 },
  { label: '问责', y: 326 },
]
</script>

<template>
  <figure class="human-responsibility neoverse-shared-content">
    <svg
      viewBox="0 0 640 342"
      role="img"
      aria-label="概念示意：蓝色阶梯依次是执行、智能、品味、设计；箭头将上升的虚线与各级阶梯相连。橙色的责任、正当性和问责三条线贯穿各阶段，汇向『人还负责什么？』。"
    >
      <defs>
        <template v-for="tone in ['capability', 'responsibility']" :key="tone">
          <linearGradient :id="`${id}-${tone}`" :class="tone" x2="0%" y2="100%">
            <stop offset="0%" stop-opacity="0.26" />
            <stop offset="100%" stop-opacity="0" />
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

      <g class="capability">
        <path :d="`${staircase}V242H3Z`" :fill="`url(#${cool})`" />
        <path class="line contour" :d="staircase" pathLength="1" />
        <path class="line dashed" :d="trend" :marker-end="coolArrow" />
        <g v-for="stage in stages" :key="stage.label">
          <path
            class="line"
            :d="`M${stage.x} ${stage.base}V${stage.top + 9}`"
            :marker-end="coolArrow"
          />
          <text class="stage" :x="stage.x" :y="stage.top - 13" text-anchor="middle">
            {{ stage.label }}
          </text>
        </g>
      </g>

      <g class="responsibility">
        <path :d="`${responsibility}V246H3Z`" :fill="`url(#${warm})`" />
        <path class="line" :d="responsibility" />
        <path
          v-for="point in crossings"
          :key="point.x"
          class="line dashed"
          :d="`M${point.x} 326V${point.top}`"
          :marker-end="warmArrow"
        />
        <g v-for="row in rows" :key="row.label">
          <text class="responsibility-label" x="60" :y="row.y" text-anchor="end">
            {{ row.label }}
          </text>
          <path class="line track" :d="`M77 ${row.y}H519`" />
          <circle v-for="point in crossings" :key="point.x" :cx="point.x" :cy="row.y" r="3.5" />
        </g>
        <path class="line track" d="M519 262Q541 262 541 284V304Q541 326 519 326M519 294H541" />
        <circle cx="541" cy="294" r="5" />
        <path
          class="line contour"
          d="M541 294C603 294 549 113 636 113"
          pathLength="1"
          :marker-end="warmArrow"
        />
      </g>
    </svg>
    <figcaption>
      <strong>人还负责什么？</strong>
      谁需要它？<br />
      错了怎么发现？<br />
      交付后谁负责？<sup class="field-note-ref">*</sup>
    </figcaption>
  </figure>
</template>

<style scoped>
.human-responsibility {
  --capability: color-mix(in srgb, #85bcff 76%, var(--chapter-tone));
  --responsibility: #ffc18d;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  align-items: center;
  gap: 20px;
  width: min(100%, 904px);
  margin: 0 auto;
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
circle,
.responsibility-label {
  fill: currentColor;
}
.line {
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.contour {
  stroke-width: 3;
}
.dashed,
.track {
  stroke-width: 1.6;
  opacity: 0.75;
}
.dashed {
  stroke-dasharray: 5 5;
}
.stage {
  fill: var(--ink);
  font: 570 23px / 1 var(--display);
}
.responsibility-label {
  font: 19px / 1 var(--display);
  dominant-baseline: central;
}
figcaption {
  color: var(--copy);
  font: 400 21px / 1.85 var(--body);
}
figcaption strong {
  display: block;
  margin-bottom: 16px;
  color: var(--responsibility);
  font: 500 26px / 1.3 var(--display);
}
@media screen and (prefers-reduced-motion: no-preference) {
  .slidev-page-active .field-steps .contour {
    stroke-dasharray: 1;
    animation: trace 820ms var(--settle) backwards;
  }
  .slidev-page-active .field-steps .responsibility .contour {
    animation-delay: 320ms;
  }
}
@keyframes trace {
  from {
    stroke-dashoffset: 1;
  }
}
</style>
