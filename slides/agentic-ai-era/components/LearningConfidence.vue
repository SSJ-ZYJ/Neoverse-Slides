<script setup lang="ts">
import { useId } from 'vue'

const fillId = useId()
const curve = 'M72 296C105 202 130 64 182 64C235 64 258 220 360 220S500 189 556 137S682 55 815 55'
const stages = [
  { x: 182, y: 64, labelX: 243, labelY: 74, name: '愚昧之峰', term: 'Mt. Stupid' },
  { x: 360, y: 220, labelX: 375, labelY: 150, name: '绝望之谷', term: 'Valley of Despair' },
  { x: 556, y: 137, labelX: 608, labelY: 160, name: '开悟山坡', term: 'Slope of Enlightenment' },
]
</script>

<template>
  <svg
    class="learning-confidence neoverse-shared-content"
    viewBox="0 0 880 354"
    role="img"
    aria-label="达克效应的流行示意：横轴为知识/技能/经验（无知、睿智、专家），纵轴为自信程度。曲线从愚昧之峰落入绝望之谷，再沿开悟山坡回升，并非实测数据。"
  >
    <defs>
      <linearGradient :id="fillId" x2="0%" y2="100%">
        <stop stop-color="var(--chapter-tone)" stop-opacity="0.28" />
        <stop offset="100%" stop-color="var(--chapter-tone)" stop-opacity="0.015" />
      </linearGradient>
    </defs>

    <text class="chart-title" x="457" y="24" text-anchor="middle">
      Dunning - Kruger Effect
      <tspan dx="5">达克效应</tspan>
    </text>
    <path class="slope" :d="`${curve}V296H72Z`" :fill="`url(#${fillId})`" />
    <path class="axes" d="M72 40V296H863M66 50l6-10 6 10M853 290l10 6-10 6" />
    <path class="curve" :d="curve" pathLength="1" />

    <g v-for="stage in stages" :key="stage.name">
      <circle :cx="stage.x" :cy="stage.y" r="5" />
      <text
        class="stage"
        :x="stage.labelX"
        :y="stage.labelY"
        :text-anchor="stage.name === '绝望之谷' ? 'middle' : 'start'"
      >
        {{ stage.name }}
        <tspan :x="stage.labelX" dy="24">{{ stage.term }}</tspan>
      </text>
    </g>

    <g text-anchor="middle">
      <text class="vertical-label" x="16" y="164">自信程度</text>
      <text transform="translate(48 164) rotate(-90)">Confidence</text>
      <text x="186" y="274">
        <tspan>无知</tspan>
        Ignorance
      </text>
      <text x="452" y="274">
        <tspan>睿智</tspan>
        Wisdom
      </text>
      <text x="752" y="274">
        <tspan>专家</tspan>
        Guru
      </text>
      <text x="457" y="337">
        <tspan>知识/技能/经验</tspan>
        Knowledge/skills/experience
      </text>
    </g>
  </svg>
</template>

<style scoped>
.learning-confidence {
  display: block;
  width: min(100%, 906px);
  margin: 0 auto;
  fill: var(--copy);
  font: 400 17px / 1 var(--body);
}
.chart-title,
tspan,
.vertical-label {
  font-size: 20px;
}
.chart-title tspan {
  fill: var(--ink);
  font-weight: 700;
}
.vertical-label {
  writing-mode: vertical-rl;
  letter-spacing: 0.14em;
}
.axes,
.curve {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.axes {
  stroke: var(--copy);
  stroke-width: 1.6;
  opacity: 0.65;
}
.curve {
  stroke: var(--chapter-tone);
  stroke-width: 4;
}
circle {
  fill: var(--ink);
  stroke: var(--chapter-tone);
  stroke-width: 11;
  stroke-opacity: 0.22;
  paint-order: stroke;
}
.stage {
  fill: var(--ink);
  font: 500 21px / 1 var(--display);
}
.stage tspan {
  fill: var(--copy);
  font: 400 17px / 1 var(--body);
}
@media screen and (prefers-reduced-motion: no-preference) {
  .slidev-page-active .field-steps .curve {
    stroke-dasharray: 1;
    animation: climb 1100ms var(--settle) backwards;
  }
  .slidev-page-active .field-steps .slope {
    animation: light 780ms var(--settle) 320ms backwards;
  }
}
@keyframes climb {
  from {
    stroke-dashoffset: 1;
  }
}
@keyframes light {
  from {
    opacity: 0;
  }
}
</style>
